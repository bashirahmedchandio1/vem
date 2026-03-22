/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef, useState } from "react";
import { 
  MessageSquare, 
  Users, 
  HelpCircle, 
  BarChart2, 
  Video, 
  Mic, 
  ScreenShare, 
  Hand, 
  Smile,
  Send,
  Settings,
  Maximize2,
  ThumbsUp,
  CheckCircle2,
  Lock,
  PlusCircle,
  Trash2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";

interface VirtualRoomProps {
  event: any;
  user: any;
  isOrganizer?: boolean;
  hasAccess?: boolean;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function VirtualRoom({ event, user, isOrganizer, hasAccess }: VirtualRoomProps) {
  const [activeTab, setActiveTab] = useState("chat");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [presenceCount, setPresenceCount] = useState(1);
  const [questions, setQuestions] = useState<any[]>([]);
  const [poll, setPoll] = useState<any>(null);
  const [pollVotes, setPollVotes] = useState<any[]>([]);
  
  const supabase = createClient();
  const channelRef = useRef<any>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasAccess) return;

    // 1. Initialize Realtime Channel
    const channel = supabase.channel(`event:${event.id}`, {
      config: {
        presence: {
          key: user?.id || 'anonymous',
        },
      },
    });

    channelRef.current = channel;

    // 2. Chat Broadcast Listener
    channel
      .on('broadcast', { event: 'chat_message' }, (payload) => {
        setMessages((prev) => [...prev, payload.payload]);
      })
      // 3. Presence Listener (Attendee Count)
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        setPresenceCount(Object.keys(state).length);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({
            user_id: user?.id,
            name: user?.user_metadata?.full_name || 'Guest',
            online_at: new Date().toISOString(),
          });
        }
      });

    // 4. Postgres Changes Listeners
    const questionsSub = supabase
      .channel('db-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'event_questions', filter: `event_id=eq.${event.id}` },
        (payload: any) => {
          if (payload.eventType === 'INSERT') {
            setQuestions((prev) => [payload.new, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setQuestions((prev) => prev.map((q: any) => q.id === payload.new.id ? payload.new : q));
          } else if (payload.eventType === 'DELETE') {
            setQuestions((prev) => prev.filter((q: any) => q.id !== payload.old.id));
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'event_polls', filter: `event_id=eq.${event.id}` },
        (payload: any) => {
          if (payload.eventType === 'INSERT') setPoll(payload.new);
          if (payload.eventType === 'UPDATE') setPoll(payload.new);
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'event_poll_votes' },
        async (payload: any) => {
          // If a vote belongs to our current active poll
          if (poll && payload.new.poll_id === (poll as any).id) {
            setPollVotes((prev) => {
               const filtered = prev.filter((v: any) => v.id !== payload.new.id);
               return [...filtered, payload.new];
            });
          }
        }
      )
      .subscribe();

    // Initial Data Fetch
    const fetchInitialData = async () => {
      // Fetch Chat History
      const { data: cData } = await supabase
        .from('event_chat_messages')
        .select('*')
        .eq('event_id', event.id)
        .order('created_at', { ascending: true })
        .limit(50);
      if (cData) setMessages(cData.map(c => ({
          id: c.id,
          user: c.user_name,
          userId: c.user_id,
          message: c.message,
          time: formatTime(new Date(c.created_at)),
          isSpeaker: c.is_speaker
      })));

      // Fetch Questions
      const { data: qData } = await supabase
        .from('event_questions')
        .select('*, user:profiles(full_name)')
        .eq('event_id', event.id)
        .order('created_at', { ascending: false });
      if (qData) setQuestions(qData);

      // Fetch Active Poll
      const { data: pData } = await supabase
        .from('event_polls')
        .select('*')
        .eq('event_id', event.id)
        .eq('is_active', true)
        .single();
      if (pData) {
          setPoll(pData);
          const { data: vData } = await supabase.from('event_poll_votes').select('*').eq('poll_id', pData.id);
          if (vData) setPollVotes(vData);
      }
    };

    fetchInitialData();

    return () => {
      supabase.removeChannel(channel);
      supabase.removeChannel(questionsSub);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event.id, hasAccess, user?.id, poll?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendChatMessage = async () => {
    if (!message.trim() || !channelRef.current) return;

    const msgData = {
      user: user?.user_metadata?.full_name || 'Guest',
      userId: user?.id,
      message: message.trim(),
      time: formatTime(new Date()),
      isSpeaker: isOrganizer
    };

    // 1. Broadcast to others
    await channelRef.current.send({
      type: 'broadcast',
      event: 'chat_message',
      payload: msgData,
    });

    // 2. Insert into DB for persistence/CRM
    await supabase.from('event_chat_messages').insert({
        event_id: event.id,
        user_id: user?.id,
        user_name: msgData.user,
        message: msgData.message,
        is_speaker: msgData.isSpeaker
    });

    setMessages((prev) => [...prev, { ...msgData, id: Math.random().toString() }]);
    setMessage("");
  };

  const submitQuestion = async (text: string) => {
      if (!text.trim() || !user) return;
      await supabase.from('event_questions').insert({
          event_id: event.id,
          user_id: user.id,
          question: text.trim()
      });
  };

  const markQuestionAnswered = async (qId: string) => {
      await supabase.from('event_questions').update({ is_answered: true }).eq('id', qId);
  };

  const deleteQuestion = async (qId: string) => {
      await supabase.from('event_questions').delete().eq('id', qId);
  };

  const createPoll = async (question: string, options: string[]) => {
      // Deactivate current poll
      if (poll) {
          await supabase.from('event_polls').update({ is_active: false }).eq('id', poll.id);
      }
      await supabase.from('event_polls').insert({
          event_id: event.id,
          question,
          options,
          is_active: true
      });
  };

  const voteOnPoll = async (optionIndex: number) => {
      if (!poll || !user) return;
      await supabase.from('event_poll_votes').upsert({
          poll_id: poll.id,
          user_id: user.id,
          option_index: optionIndex
      });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!hasAccess) {
    return (
      <div className="h-[calc(100vh-64px)] bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
          <div className="h-20 w-20 bg-rose-500/10 rounded-full flex items-center justify-center mb-6">
              <Lock className="h-10 w-10 text-rose-500" />
          </div>
          <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Access Restricted</h2>
          <p className="text-gray-400 max-w-sm">This room is only available to registered ticket holders for &quot;{event.title}&quot;.</p>
          <Button className="mt-8 bg-[#b00b31] hover:bg-[#900a28]" onClick={() => window.history.back()}>Go Back</Button>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-slate-950 text-white">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="h-16 px-6 border-b border-white/5 flex items-center justify-between shrink-0 bg-slate-900/50 backdrop-blur-md">
           <div className="flex items-center gap-4">
               <div className="h-10 w-10 rounded-xl bg-[#b00b31] flex items-center justify-center font-bold text-lg">V</div>
               <div>
                   <h2 className="text-sm font-black tracking-tight leading-none mb-1">{event.title}</h2>
                   <div className="flex items-center gap-2">
                       <Badge className="bg-emerald-500/20 text-emerald-400 border-none h-4 text-[9px] uppercase font-bold tracking-widest px-1.5 animate-pulse">LIVE</Badge>
                       <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Main Stage • {presenceCount} Watching</span>
                   </div>
               </div>
           </div>
           <div className="flex items-center gap-3">
               <Button variant="ghost" size="icon" className="h-10 w-10 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl">
                    <Maximize2 className="h-5 w-5" />
               </Button>
               <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 h-10 px-6 rounded-xl font-bold" onClick={() => window.location.href = '/dashboard'}>
                    Exit Room
               </Button>
           </div>
        </div>

        {/* Video Player Area */}
        <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                    src={event.banner_url || "https://images.unsplash.com/photo-1475721027785-f74ecd389a19?w=1600&q=80"} 
                    alt="Live Stream" 
                    className="w-full h-full object-cover grayscale brightness-50"
                />
            </div>
            
            <div className="relative z-10 w-full max-w-4xl aspect-video bg-slate-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col">
                <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
                    <div className="h-24 w-24 rounded-full bg-[#b00b31]/10 flex items-center justify-center mb-6">
                        <Video className="h-12 w-12 text-[#b00b31] animate-pulse" />
                    </div>
                    <h3 className="text-2xl font-black mb-2 uppercase tracking-tight">Live Stream Connection</h3>
                    <p className="text-gray-400 max-w-md">Waiting for broadcast metadata from the production encoder. Region: Auto-Global.</p>
                </div>
                
                {/* Control Bar */}
                <div className="h-20 bg-black/60 backdrop-blur-xl border-t border-white/5 px-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                         <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center cursor-pointer hover:bg-[#b00b31] transition-colors">
                             <Mic className="h-5 w-5" />
                         </div>
                         <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center cursor-pointer hover:bg-[#b00b31] transition-colors">
                             <Video className="h-5 w-5" />
                         </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button className="h-11 px-6 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold border-none">
                            <ScreenShare className="mr-2 h-4 w-4" />
                            Share
                        </Button>
                        <Button className="h-11 px-6 rounded-2xl bg-[#b00b31] hover:bg-[#900a28] text-white font-bold border-none">
                            <Hand className="mr-2 h-4 w-4" />
                            Raise Hand
                        </Button>
                    </div>
                    <div className="flex items-center gap-4">
                        <Smile className="h-6 w-6 text-gray-400 cursor-pointer hover:text-white" />
                        <Settings className="h-6 w-6 text-gray-400 cursor-pointer hover:text-white" />
                    </div>
                </div>
            </div>

            {/* PIP / Thumbnail (Speaker) */}
            <div className="absolute bottom-8 right-8 w-64 aspect-video bg-slate-800 rounded-2xl border border-white/20 shadow-xl overflow-hidden group">
                 {/* eslint-disable-next-line @next/next/no-img-element */}
                 <img src={`https://api.dicebear.com/7.x/identicon/svg?seed=${event.organizer?.full_name}`} alt="Speaker" className="h-full w-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                 <div className="absolute bottom-3 left-3">
                     <p className="text-[10px] font-black uppercase text-white tracking-widest mb-0.5">Primary Speaker</p>
                     <p className="text-xs font-bold text-gray-300">{event.organizer?.full_name || 'Presenter'}</p>
                 </div>
            </div>
        </div>
      </div>

      {/* Sidebar - Engagement Section */}
      <div className="w-[400px] border-l border-white/5 bg-slate-900/50 flex flex-col shrink-0">
         <Tabs defaultValue="chat" className="flex-1 flex flex-col">
            <div className="px-4 py-4 shrink-0 border-b border-white/5">
                <TabsList className="w-full bg-black/40 p-1 rounded-2xl h-12 border border-white/5">
                    <TabsTrigger value="chat" className="flex-1 rounded-xl data-[state=active]:bg-[#b00b31] data-[state=active]:text-white transition-all font-bold text-xs uppercase tracking-widest gap-2">
                        <MessageSquare className="h-4 w-4" />
                        Chat
                    </TabsTrigger>
                    <TabsTrigger value="qa" className="flex-1 rounded-xl data-[state=active]:bg-[#b00b31] data-[state=active]:text-white transition-all font-bold text-xs uppercase tracking-widest gap-2">
                        <HelpCircle className="h-4 w-4" />
                        Q&A
                        {questions.filter(q => !q.is_answered).length > 0 && (
                            <span className="h-2 w-2 rounded-full bg-white ml-0.5" />
                        )}
                    </TabsTrigger>
                    <TabsTrigger value="polls" className="flex-1 rounded-xl data-[state=active]:bg-[#b00b31] data-[state=active]:text-white transition-all font-bold text-xs uppercase tracking-widest gap-2">
                        <BarChart2 className="h-4 w-4" />
                        Polls
                    </TabsTrigger>
                </TabsList>
            </div>

            <div className="flex-1 overflow-hidden">
                <TabsContent value="chat" className="mt-0 h-full flex flex-col">
                    <div className="flex-1 overflow-y-auto px-6 space-y-4 scrollbar-hide py-4 font-inter">
                        {messages.length === 0 && (
                            <div className="text-center py-12 text-gray-500 italic text-xs uppercase tracking-widest font-bold">
                                Welcome to the chat! <br/> Be the first to say something.
                            </div>
                        )}
                        {messages.map((msg, idx) => (
                            <div key={msg.id || idx} className="group animate-in slide-in-from-bottom-2 fade-in duration-300">
                                <div className="flex items-baseline justify-between mb-1">
                                    <span className={cn(
                                        "text-[10px] font-black uppercase tracking-widest",
                                        msg.isSpeaker ? "text-[#b00b31]" : "text-gray-400"
                                    )}>
                                        {msg.user} {msg.isSpeaker && "• HOST"}
                                    </span>
                                    <span className="text-[9px] text-gray-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">{msg.time}</span>
                                </div>
                                <div className={cn(
                                    "p-3 rounded-2xl text-sm border",
                                    msg.isSpeaker ? "bg-[#b00b31]/5 border-[#b00b31]/20 text-gray-200" : "bg-white/5 border-white/5 text-gray-300"
                                )}>
                                    {msg.message}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
                    
                    {/* Input Area */}
                    <div className="p-6 border-t border-white/5 bg-black/40">
                        <div className="relative">
                            <input 
                                type="text" 
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
                                placeholder="Say something to the room..." 
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-4 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-[#b00b31] text-white placeholder:text-gray-600 font-medium"
                            />
                            <Button 
                                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-10 w-10 p-0 bg-[#b00b31] hover:bg-[#900a28] rounded-xl shadow-lg shadow-[#b00b31]/20 transition-all active:scale-95"
                                disabled={!message.trim()}
                                onClick={sendChatMessage}
                            >
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="qa" className="mt-0 h-full flex flex-col p-6 overflow-hidden">
                    <div className="flex-1 overflow-y-auto space-y-4 mb-4 scrollbar-hide pr-1">
                        {questions.length === 0 && (
                            <div className="text-center py-12 text-gray-500 italic text-xs uppercase tracking-widest font-bold">
                                No questions yet.
                            </div>
                        )}
                        {questions.map((q) => (
                            <div key={q.id} className="p-4 bg-white/5 rounded-2xl border border-white/5 group relative transition-all hover:bg-white/10">
                                <div className="flex items-center justify-between mb-2">
                                    <Badge className={cn("text-[9px] font-black", q.is_answered ? "bg-emerald-500/10 text-emerald-400" : "bg-white/5 text-gray-400")}>
                                        {q.is_answered ? "ANSWERED" : "PENDING"}
                                    </Badge>
                                    <div className="flex items-center gap-1.5 text-gray-400">
                                        {isOrganizer ? (
                                             <div className="flex items-center gap-2">
                                                 {!q.is_answered && (
                                                     <Button size="icon" variant="ghost" className="h-6 w-6 text-emerald-500 hover:bg-emerald-500/10" onClick={() => markQuestionAnswered(q.id)}>
                                                         <CheckCircle2 className="h-3 w-3" />
                                                     </Button>
                                                 )}
                                                 <Button size="icon" variant="ghost" className="h-6 w-6 text-rose-500 hover:bg-rose-500/10" onClick={() => deleteQuestion(q.id)}>
                                                     <Trash2 className="h-3 w-3" />
                                                 </Button>
                                             </div>
                                        ) : (
                                            <>
                                                <ThumbsUp className="h-3 w-3" />
                                                <span className="text-[10px] font-bold">{q.upvotes || 0}</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                                <p className="text-sm text-gray-200 mb-2 font-medium">{q.question}</p>
                                <p className="text-[9px] font-black uppercase tracking-widest text-gray-500">— {q.user?.full_name || 'Attendee'}</p>
                            </div>
                        ))}
                    </div>
                    <div className="space-y-3 shrink-0">
                        <textarea 
                            id="qa-input"
                            placeholder="Ask a question..."
                            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:ring-1 focus:ring-[#b00b31] text-white placeholder:text-gray-600 h-24 resize-none font-medium"
                        />
                        <Button 
                            className="w-full bg-[#b00b31] text-white hover:bg-[#900a28] rounded-xl font-bold h-12 transition-all active:scale-[0.98] shadow-lg shadow-[#b00b31]/20"
                            onClick={() => {
                                const input = document.getElementById('qa-input') as HTMLTextAreaElement;
                                submitQuestion(input.value);
                                input.value = '';
                            }}
                        >
                            Submit Question
                        </Button>
                    </div>
                </TabsContent>

                <TabsContent value="polls" className="mt-0 p-6 flex flex-col h-full">
                     <div className="flex-1 overflow-y-auto space-y-6 scrollbar-hide">
                         {isOrganizer && (
                             <div className="p-4 bg-white/5 border border-dashed border-white/10 rounded-2xl mb-4">
                                 <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3">Host Tool</p>
                                 <Button className="w-full bg-[#b00b31] hover:bg-[#900a28] h-10 rounded-xl text-xs font-bold gap-2" onClick={() => {
                                     const q = prompt("Enter poll question:");
                                     const opts = prompt("Enter options (comma separated):");
                                     if (q && opts) createPoll(q, opts.split(',').map(o => o.trim()));
                                 }}>
                                     <PlusCircle className="h-4 w-4" />
                                     Launch New Poll
                                 </Button>
                             </div>
                         )}
                         
                         {!poll ? (
                             <div className="text-center py-24 text-gray-500">
                                 <BarChart2 className="h-12 w-12 mx-auto mb-4 opacity-20" />
                                 <p className="text-xs uppercase tracking-widest font-black">No active polls at this moment.</p>
                             </div>
                         ) : (
                                <div className="p-6 bg-[#b00b31]/5 rounded-3xl border border-[#b00b31]/20 space-y-6 animate-in zoom-in-95 duration-500">
                                    <Badge className="bg-[#b00b31] text-white text-[9px] font-black rounded-lg uppercase tracking-tighter">LIVE POLL</Badge>
                                    <h4 className="text-lg font-black uppercase tracking-tight leading-tight">{poll.question}</h4>
                                    <div className="space-y-4">
                                        {poll.options.map((opt: string, idx: number) => {
                                            const vCount = pollVotes.filter(v => v.option_index === idx).length;
                                            const totalV = pollVotes.length || 1;
                                            const perc = Math.round((vCount / totalV) * 100);
                                            const myVote = pollVotes.some(v => v.user_id === user?.id && v.option_index === idx);

                                            return (
                                                <div 
                                                    key={idx} 
                                                    className={cn(
                                                        "relative cursor-pointer group",
                                                        pollVotes.some(v => v.user_id === user?.id) ? "pointer-events-none" : ""
                                                    )}
                                                    onClick={() => voteOnPoll(idx)}
                                                >
                                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-1.5 px-1">
                                                        <span className={myVote ? "text-white" : "text-gray-400"}>{opt} {myVote && "• YOUR VOTE"}</span>
                                                        <span className="text-[#b00b31] font-bold">{perc}%</span>
                                                    </div>
                                                    <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden border border-white/5 relative">
                                                        <div 
                                                            className={cn(
                                                                "h-full transition-all duration-1000 ease-out",
                                                                myVote ? "bg-white" : "bg-[#b00b31]"
                                                            )} 
                                                            style={{ width: `${perc}%` }} 
                                                        />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <p className="text-[10px] font-bold text-gray-500 text-center uppercase tracking-widest">{pollVotes.length} total votes cast</p>
                                </div>
                         )}
                     </div>
                </TabsContent>
            </div>

            {/* Participants Bar */}
            <div className="h-16 px-6 border-t border-white/5 flex items-center justify-between shrink-0 bg-black/40">
                <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-[#b00b31]" />
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{presenceCount} Watching Live</span>
                </div>
                <div className="flex -space-x-1.5">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-7 w-7 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all cursor-crosshair">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i + presenceCount}`} alt="user" className="h-full w-full object-cover" />
                        </div>
                    ))}
                    <div className="h-7 w-7 rounded-full border-2 border-slate-900 bg-[#b00b31] flex items-center justify-center text-[8px] font-black text-white pointer-events-none">
                        +{presenceCount > 4 ? presenceCount - 4 : 0}
                    </div>
                </div>
            </div>
         </Tabs>
      </div>
    </div>
  );
}

# Virtual Event Management Platform – Clean Architecture Plan

Tech Stack

- Next.js (App Router)
- TypeScript
- Supabase (Auth + Database + RLS)
- TailwindCSS
- shadcn/ui

---

# 1. Product Modules

Core modules of the platform:

1. Authentication
2. Dashboard
3. Events Management
4. Event Sessions
5. Speakers
6. Attendees
7. Virtual Event Room
8. Analytics
9. Announcements
10. Billing
11. User Account

---

# 2. Application Routes

Public Routes

/
/events/[slug]
/login
/signup

Dashboard Routes

/dashboard
/dashboard/events
/dashboard/events/create
/dashboard/events/[eventId]
/dashboard/events/[eventId]/sessions
/dashboard/events/[eventId]/speakers
/dashboard/events/[eventId]/attendees
/dashboard/events/[eventId]/analytics

System Routes

/dashboard/profile
/dashboard/settings
/dashboard/billing
/dashboard/announcements

---

# 3. Dashboard Structure

Sections:

Overview Statistics
Upcoming Events
Recent Activity
Quick Create Event
Announcements

---

# 4. Events Module

Purpose

Create and manage virtual events.

Features

Create event
Edit event
Delete event
Publish event

Event Fields

Title
Description
Start date
End date
Timezone
Event type
Visibility

---

# 5. Sessions Module

Purpose

Manage event sessions such as talks, workshops, and panels.

Fields

Session title
Session description
Speaker
Start time
End time
Room

---

# 6. Speakers Module

Purpose

Manage speaker profiles for events.

Fields

Name
Bio
Avatar
Company
Title
Social links

---

# 7. Attendees Module

Purpose

Manage event registrations.

Features

Registration list
Ticket status
Export attendees

Fields

Name
Email
Ticket type
Registration date

---

# 8. Virtual Event Room

Route

/event/[eventId]

Features

Live stage
Chat
Q&A
Session navigation
Networking rooms

---

# 9. Analytics Module

Purpose

Provide event performance insights.

Metrics

Total attendees
Session attendance
Engagement metrics
Peak attendance

---

# 10. Announcements Module

Purpose

Show platform updates and messages.

Types

Platform updates
Feature releases
Maintenance alerts

---

# 11. Billing Module

Plans

Starter
Pro
Enterprise

Features

Subscription management
Usage tracking
Invoices

---

# 12. User Account Module

Profile

Update name
Avatar
Organization
Bio

Settings

Theme
Timezone
Language

Security

Password reset
Account deletion

---

# 13. Core Database Tables

profiles
user_settings
subscriptions
announcements

events
sessions
speakers
attendees

analytics_events

---

# 14. UI Layout System

Main layout

Sidebar navigation
Top navbar
Content area

Sidebar Links

Dashboard
Events
Speakers
Attendees
Analytics
Announcements
Billing
Settings

---

# 15. Key UI Components

StatisticCard
EventCard
SessionTable
SpeakerCard
AttendeeTable
AnnouncementCard
BillingCard

---

# 16. MVP Scope

For first version build only:

Auth
Dashboard
Events
Sessions
Speakers
Attendees
Announcements
User Profile

Exclude initially:

Billing
Virtual Event Rooms
Advanced analytics

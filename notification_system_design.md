# Stage 1: Notification System Design

## Overview
Fetch notifications from a protected API and show top 10 unread based on priority and recency.

## Middleware
- Logger logs all requests
- Auth validates access code

## Priority Logic
placement > result > event
then latest timestamp

## Flow
Client → Auth → Logger → Fetch API → Sort → Return

## Constraints
- No DB
- Real-time API
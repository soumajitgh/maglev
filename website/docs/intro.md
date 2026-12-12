---
slug: /
sidebar_position: 1
title: Introduction
---

# Maglev docs

These are my notes from learning the
[OneBusAway Maglev](https://github.com/OneBusAway/maglev) codebase. They are
unofficial. For intended API behavior, the
[Maglev wiki](https://github.com/OneBusAway/maglev/wiki) is the source of
truth.

## What Maglev is

Maglev is a Go rewrite of the OneBusAway (OBA) REST API server. It:

- loads **static GTFS** data (agencies, routes, stops, trips, schedules) into
  **SQLite**,
- polls **GTFS-Realtime** feeds (vehicle positions, trip updates, alerts) and
  keeps that data **in memory**,
- serves **OneBusAway-compatible JSON** and **GTFS-RT protobuf** to clients
  such as the OneBusAway iOS, Android and web apps.

## Where to start

1. [Getting started](./getting-started.md): build and run the server
   locally.
2. [Codebase map](./codebase-map.md): what lives where in the repository.

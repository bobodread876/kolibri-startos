# Kolibri for StartOS

Learning Equality’s Kolibri brings learning materials to classrooms with limited connectivity. A coach imports content once, assigns lessons over the local network, and can follow each learner’s progress. This package runs the upstream application with SQLite and includes the content library and facility records in StartOS backups. [Upstream project](https://github.com/learningequality/kolibri) · [Setup and offline import](instructions.md)

## Table of Contents

- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [File Models](#file-models)
- [Dependencies](#dependencies)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Installation and First-Run Flow](#installation-and-first-run-flow)
- [Actions](#actions)
- [Tasks](#tasks)
- [Health Checks](#health-checks)
- [Backups and Restore](#backups-and-restore)
- [Limitations and Differences](#limitations-and-differences)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

## Image and Container Runtime

The image installs the upstream Python wheel, verified by SHA-256, on a digest-pinned Python slim base. A startup step assigns the volume to the service account. Kolibri runs in the foreground as that account on x86_64 and aarch64.

## Volume and Data Layout

The `main` volume mounts at `/kolibri`, the application’s home. It contains the SQLite facility and progress database, imported channel metadata and material under `content/`, and upstream configuration. Content size drives the storage requirement.

## File Models

StartOS stores the selected interactive-resource address in `main/startos-settings.json`. Kolibri manages its own accounts, classroom settings and content index.

## Dependencies

The classroom runs independently. A second Kolibri device on the local network can supply content while the server is offline.

## Network Access and Interfaces

The **Kolibri** web interface serves learners, coaches and administrators on internal port 8080. The **Interactive resources** interface serves embedded activities on port 8081, giving those activities a separate browser origin. StartOS provides the external addresses and TLS. Learner devices must be able to reach both addresses to use embedded content.

## Installation and First-Run Flow

The first launch opens Kolibri’s setup wizard. Complete it on a trusted local network before sharing the URL. The administrator can create a facility or join an existing one, then import channels and enrol learners.

## Actions

**Set resource address** selects the StartOS address used by the browser for embedded content. Use this when classroom devices connect over a different gateway.

## Tasks

There are no StartOS tasks. Coaches manage lessons and reports in Kolibri.

## Health Checks

The Kolibri check requests the application’s information endpoint. Allow time on first launch for database initialization.

## Backups and Restore

StartOS backs up the complete home volume while the service is stopped. A restore returns the learning materials, accounts, assignments and progress records together. Restore the package before reconnecting learners to a replacement server.

## Limitations and Differences

A USB drive attached to a learner’s browser computer is available to that computer. Use Kolibri on the computer to import an exported channel, then import from that device over the classroom LAN. StartOS assigns external ports, so use the interface addresses shown in StartOS.

## Quick Reference for AI Consumers

The package exposes two interfaces and one persistent volume.

```yaml
package_id: kolibri
architectures: [x86_64, aarch64]
subcontainers: [kolibri]
volumes: { main: /kolibri }
file_models: [main/startos-settings.json]
startos_managed_env_vars: [KOLIBRI_HOME, KOLIBRI_ZIP_CONTENT_ORIGIN]
dependencies: []
interfaces:
  web: { type: ui, port: 8080 }
  resources: { type: api, port: 8081 }
actions: [set-resource-url]
tasks: []
health_checks: [kolibri]
```

# Simple App Logger

`simple_app_logger` sends application logs and device metadata to the App
Logger API. It supports durable offline logging, configurable batching,
automatic retries, and short-lived installation authentication.

Start with [Installation](#installation), browse the [Public API reference](#public-api-reference), or read the guides to [monitoring actions](#monitoring-actions) and [custom fields](#custom-fields). See [Log ingestion](#log-ingestion) and [Log retention and the sweeper](#log-retention-and-the-sweeper) for how the API accepts and expires logs.

## Features

- Information, warning, and error logs with optional actions.
- Durable log queue backed by Hive.
- Size-based and time-based batch delivery.
- Automatic retry after network and server failures.
- Automatic recovery when connectivity returns.
- Short-lived installation tokens on Android, iOS, macOS, and Windows.
- Secure installation-token storage.
- Device registration, metadata updates, and custom fields.
- Android, iOS, macOS, Windows, Linux, and web support.

## Installation

For a release available on pub.dev, add the package to your Flutter project.

```bash
flutter pub add simple_app_logger
```

To use a specific Git revision, add this to your app's `pubspec.yaml` and run
`flutter pub get`. Replace `your-tag-or-commit` with a release tag or commit
available in the repository.

```yaml
dependencies:
  simple_app_logger:
    git:
      url: https://github.com/Jifflis/simple_app_logger.git
      ref: your-tag-or-commit
```

The package declares Dart `^3.9.2`. Use a Flutter SDK whose bundled Dart
version and platform toolchains satisfy the package and its dependencies.

Import the public entry point.

```dart
import 'package:simple_app_logger/simple_app_logger.dart';
```

## Backend requirements

Create a project in App Logger and generate a project API key before
initializing the SDK. The default backend is `https://api.app-logger.com`.

Installation authentication requires the bootstrap key to grant
`installations:issue`, `devices:write`, `instances:write`, `logs:write`, and
`custom_fields:write`. The SDK requests all four ingestion scopes when it
registers, even if your app only calls the logging methods. With direct API-key
authentication, grant the scopes used by the operations in your app.

A distributed app exposes its bundled project key to users who inspect the
build. Use a restricted ingestion key and keep dashboard credentials and
administrative tokens out of the app.

## Get a project API key

1. Sign in to the [App Logger dashboard](https://app.app-logger.com/) and open
   **Projects**. Create a project if you do not have one yet.
2. As the project owner, open **Project settings** using the gear on the project
   card.
3. Select **Generate token** and confirm. The dashboard calls this an **API
   token**. Use its value as the SDK's project API key.
4. Select **Copy token** and store the value securely before closing the dialog.
   The full value is shown only once. **Generated tokens** shows existing
   token records, while their full values cannot be recovered.
5. Pass the copied value to `SimpleAppLogger.init(key: …)`. If you use
   `String.fromEnvironment('APP_LOGGER_API_KEY')` as shown below, supply the
   value with `--dart-define=APP_LOGGER_API_KEY=<your-key>` when building or
   running your Flutter app.

If **Generate token** is disabled because an active token already exists,
use the saved key or coordinate a replacement through **Generated tokens**.
Deactivating a token can interrupt delivery for apps that still use it.

## Basic setup

Initialize Flutter bindings and the logger before using it:

```dart
import 'package:flutter/widgets.dart';
import 'package:simple_app_logger/simple_app_logger.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await SimpleAppLogger.init(
    key: const String.fromEnvironment('APP_LOGGER_API_KEY'),
  );

  await SimpleAppLogger.info('Application started');
  runApp(const MyApp());
}
```

Initialization prepares local storage first. Authentication and delivery
continue in the background, so an offline application can begin capturing logs
once initialization completes. Call the SDK after awaiting `init()`.
Logging and mutation methods invoked while the SDK is inactive return without
sending. `shouldReview()` returns `false` while inactive, and `getInstanceId()`
requires initialized preferences.

Before sending queued logs, the logger registers the device with
its platform model, application version, and device/OS version. The application
version comes from `package_info_plus` and includes the build number when one is
available (for example, `2.4.1+38`) unless `appVersion` is supplied to
`SimpleAppLogger.init()`.

## Example application

A complete cross-platform sample is available in the [example](https://github.com/Jifflis/simple_app_logger/tree/main/example)
directory. Run it with:

```bash
cd example
flutter run --dart-define=APP_LOGGER_API_KEY=your-project-api-key
```

The sample provides controls for logging, flushing, device updates, custom
fields, and review status. Use it to observe delivery and offline recovery
interactively.

## Configuration

```dart
await SimpleAppLogger.init(
  key: 'your-project-api-key',
  batchSize: 25,
  flushInterval: const Duration(seconds: 5),
  maxQueuedLogs: 1000,
  useInstallationAuth: true,
  captureUnhandledError: true,
);
```

| Option | Default | Description |
| --- | --- | --- |
| `key` | Required | Project API key used for bootstrap or direct authentication. |
| `batchSize` | `25` | Logs per request. Must be between 1 and 50. |
| `flushInterval` | 5 seconds | Positive delay used to schedule an ordinary flush. Network, authentication, and server pauses can extend delivery time. |
| `maxQueuedLogs` | `1000` | Maximum locally queued logs. Must be at least `batchSize`. |
| `appVersion` | Detected automatically | Version and build number used for installation registration and `X-App-Version`. |
| `useInstallationAuth` | `true` | Enables installation tokens on supported platforms. |
| `captureUnhandledError` | `false` | Captures Flutter framework errors and uncaught root-isolate Dart errors. |
| `apiLog` | `null` | Optional callback for formatted HTTP request and response diagnostics. |

Set `appVersion` explicitly when tests, custom build systems, or the backend
version allowlist require a specific value. Valid backend versions contain
letters, numbers, `.`, `_`, `+`, or `-` and are at most 50 characters.
When overriding a release version, include its build number explicitly, such
as `appVersion: '2.4.1+38'`.

## Public API reference

All entries below are static members of `SimpleAppLogger`, exported through
`package:simple_app_logger/simple_app_logger.dart`. HTTP success and local
completion are distinct. A `Future<void>` from a log or metadata method
provides no server receipt or delivery ID.

| Member | Result and behavior | Scope used by API calls |
| --- | --- | --- |
| `init({required String key, ...})` | `Future<void>`. Opens scoped storage and starts background recovery. See [configuration](#configuration). | `installations:issue` for installation registration and `devices:write` for device initialization. |
| `info(String message, {String action = ''})` | `Future<void>`. Queues an informational event. | `logs:write` |
| `warning(String message, {String action = ''})` | `Future<void>`. Queues a warning event. | `logs:write` |
| `error(String message, {String action = ''})` | `Future<void>`. Queues an error event. | `logs:write` |
| `recordUnhandledError(Object error, StackTrace stack, {String action = 'zone_crash'})` | `Future<void>`. Queues the error and stack as an error event. | `logs:write` |
| `getInstanceId()` | `String`. Reads or creates the local installation identifier after initialization. | None |
| `updateDevice(Map<String, dynamic> body)` | `Future<void>`. Attempts an update for this installation's device. | `devices:write` |
| `setCustomField({required String fieldName, required String value, String type = 'text'})` | `Future<void>`. Sets a custom-field value for this installation. | `custom_fields:write` |
| `shouldReview()` | `Future<bool>`. Consumes a matching review marker and returns whether the API found one. | `instances:write` |
| `flush()` | `Future<void>`. Attempts pending work for the active destination. | Scopes required by pending requests. |
| `dispose()` | `Future<void>`. Stops background work, attempts a final log flush, and closes this SDK's storage handles. | Scopes required by the final flush. |
| `deliveryStatus` | `LogDeliveryStatus`. Reads the latest local delivery snapshot. | None |
| `deliveryStates` | `Stream<LogDeliveryStatus>`. Broadcasts changes. Read `deliveryStatus` separately for the current value. | None |
| `isInit` | `bool`. Reports whether the SDK is initialized. Local readiness does not establish connectivity or server authorization. | None |
| `apiKey` | `String`. The key assigned during initialization. Configure it through `init()`. Keep this value out of app logs and support tickets. | None |

## Logging

```dart
await SimpleAppLogger.info('Application started');
await SimpleAppLogger.warning('Checkout response was slow');
await SimpleAppLogger.error('Payment request failed');
```

Every log contains a unique event ID, the persistent application instance ID,
the UTC event time, message, and level. Use a non-empty message. You can omit
`action:` on every logging method. When omitted, `info`, `warning`, and `error`
use an empty string, and `recordUnhandledError` uses `zone_crash`. If you supply
an action, keep it to at most 100 characters. Retries keep the original event ID.

Await a logging method to finish enqueueing while the SDK is active. Use
`flush()` for an immediate delivery attempt. For confirmation that an event
reached the API, check the dashboard.

### Monitoring actions

An action is an optional label that groups log events you want to monitor.
Give an event an `action:` when you want to count it over time, find the
devices that performed it, or filter logs by it. The log message describes
what happened in that instance.

**Use actions only for events you intend to monitor in View Actions.** For
example, monitor completed checkouts or finished onboarding if those events
matter to your team. Leave `action:` off routine screen visits, menu clicks,
debug messages, and one-off warnings or errors unless you specifically want
to track them. Those logs still appear in the log timeline with their message
and severity. Keeping the action list focused makes the events you care about
easier to find and compare.

```dart
// Monitor this event in View Actions.
await SimpleAppLogger.info(
  'Checkout completed',
  action: 'checkout_completed',
);

// Keep these diagnostics in the log timeline.
await SimpleAppLogger.warning('Checkout response was slow');
await SimpleAppLogger.error('Payment request failed');
```

1. Choose a short, stable action value such as `checkout_completed`. Use the same value each time that event happens. Keep order IDs, timestamps, user identifiers, and other per-event values out of the action.
2. Open **View Actions** in the dashboard and choose the period you want to review. Select the action to see the associated devices or use the **Action** filter to find matching logs.
3. To make a label easier to read, a project admin or owner with project-wide access can choose **Manage action → Edit display name**. For example, set **Checkout completed** as the display name for `checkout_completed`. A blank display name shows the original value. The SDK keeps sending the same action value.

### Unhandled errors

Enable automatic capture for Flutter framework errors and uncaught root-isolate
errors:

```dart
await SimpleAppLogger.init(
  key: 'your-project-api-key',
  captureUnhandledError: true,
);
```

Framework errors use `unhandled_error`. Uncaught root-isolate Dart errors
use `uncaught_crash`. Forward errors from an application-owned zone with
`recordUnhandledError(error, stack)`, which defaults to `zone_crash`.
Use these actions for the dashboard's **Unhandled errors** filter. The method
also accepts a custom action if the report belongs in a different category.

```dart
import 'dart:async';

import 'package:flutter/widgets.dart';
import 'package:simple_app_logger/simple_app_logger.dart';

void main() {
  runZonedGuarded(() async {
    WidgetsFlutterBinding.ensureInitialized();
    await SimpleAppLogger.init(
      key: 'your-project-api-key',
      captureUnhandledError: true,
    );
    runApp(const MyApp());
  }, (error, stack) {
    SimpleAppLogger.recordUnhandledError(error, stack);
  });
}
```

The SDK forwards errors to handlers that were installed before initialization.
Native process crashes and forced termination cannot be captured reliably by
Dart error handlers.

## Batching and offline behavior

The SDK saves logs locally and attempts delivery when:

- The queue reaches `batchSize`.
- `flushInterval` elapses.
- Connectivity returns.
- `SimpleAppLogger.flush()` is called.

The SDK removes logs after the API acknowledges them. Network failures and
temporary server errors leave logs in the queue for retry. Permanently
rejected events are removed and recorded in a local rejection summary.

If `maxQueuedLogs` is reached, the oldest logs are permanently removed before
newer logs are added. This keeps storage bounded and favors recent events.
Increase the limit if the application may remain offline for long periods.

### Switching project keys

Await `SimpleAppLogger.init()` before sending events under a new key. Each
key has its own persistent queue and installation credentials. Logs queued
under a previous key stay with that key, including when it is rotated.
Versions that used shared storage may leave older logs on the device. Upgrade
after draining the old queue under its original configuration if those logs
must be delivered.

### Delivery status and daily quotas

If the API enforces the daily quota and a batch would exceed the remaining allowance, the SDK
pauses delivery until the next retry time. The pause survives app restarts,
and queued logs still count toward `maxQueuedLogs`.

Read the current snapshot and subscribe to changes.

```dart
final current = SimpleAppLogger.deliveryStatus;
final subscription = SimpleAppLogger.deliveryStates.listen((status) {
  if (status.state == LogDeliveryState.dailyLimitReached) {
    showQuotaNotice(status.queuedLogs, status.nextRetryAt?.toLocal());
  }
});

// Cancel the subscription when the host widget or service closes.
await subscription.cancel();
```

| Delivery state | Meaning |
| --- | --- |
| `ready` | No delivery pause or failure is currently reported. This can be the initial state. |
| `delivering` | A flush is sending or draining queued logs. |
| `rateLimited` | The server asked the SDK to pause for an ordinary rate limit or emergency ingestion ceiling. |
| `dailyLimitReached` | The server paused the batch because it would exceed the plan's daily log allowance. |
| `authenticationRequired` | The SDK cannot deliver with the current credentials or authorization. |
| `invalidEvent` | The server permanently rejected an event. The SDK records a local dead-letter summary and removes the event from delivery. |
| `offline` | Delivery is temporarily unavailable. Network and retryable API errors can both produce this state. |

`queuedLogs` is the current scope's local log count and excludes queued
metadata requests. `nextRetryAt` is optional. Convert it to local time before
displaying it. A scheduled retry is a best-effort wake-up and depends on app
execution and connectivity.

See the [daily quota design notes](docs/features/daily-log-ingestion-quotas.md)
for the retry rules and how the SDK reports logs dropped during a quota pause.

## Log ingestion

Ingestion is the process of accepting and storing new logs. The Flutter SDK
queues events on the device, the API validates and stores them, and the
dashboard reads accepted activity and usage from the API.

### From the SDK queue to the API

1. The SDK creates a stable event ID and queues the log locally. It sends queued logs to `POST /api/logs/batch` after authenticating and registering the device. A batch can contain up to 50 events.
2. The API identifies the project from the credential, checks `logs:write`, validates the events and their installation IDs, and checks for duplicate event IDs within the project.
3. The API commits new events and, when quota accounting is enabled, updates the accepted count in the same transaction. Retrying the same event IDs acknowledges already accepted events without charging quota again.
4. The SDK removes acknowledged events from its queue. For a retryable failure, it keeps the events and tries again. Read [Delivery status and daily quotas](#delivery-status-and-daily-quotas) to track the local queue.

The API stores two timestamps. `actual_log_time` is when the device recorded
the event and appears in activity reports. `created_at` is when the API
received the event and determines quota usage and retention. For example, a log
recorded offline on Monday and received Tuesday can appear in Monday’s activity
while counting toward Tuesday’s quota.

### Daily quota and Usage

The daily plan quota is a shared allowance for newly accepted logs across the
project’s devices and writers. A quota window normally resets at midnight in
the **project’s time zone**. A window already open when the project time zone
changes keeps its scheduled reset. The next window uses the new time zone.

| Mode | Behavior |
| --- | --- |
| Disabled | Plan quota accounting and enforcement are off. |
| Monitoring (`shadow`) | The API counts accepted logs and allows writes above the plan limit, subject to other ingestion controls. |
| Enforced (`active`) | The API rejects a batch if its new events would exceed the remaining allowance. |

For example, if a project has room for 10 new logs and receives a batch of 25
new events, enforced ingestion rejects the entire batch with
`429 daily_log_limit_exceeded`. A compatible SDK keeps the batch and waits for
the retry time. If its local queue fills, it evicts the oldest entries. Usage
history distinguishes repeated rejected attempts from confirmed queue drops
reported by compatible installations.

When reporting is enabled, project owners and admins can open **Projects →
your project → Usage** to see accepted logs, the daily limit or **Unlimited**,
remaining allowance where applicable, the reset time, and past quota incidents.
Super Admins manage reporting visibility and enforcement independently under
**SU Console → Overview → Ingestion health**. API rate limits and the emergency
ingestion ceiling can still pause writes on unlimited plans.

## Log retention and the sweeper

Retention is how long accepted logs stay stored under the project’s effective
plan. The **retention sweeper** is a background API worker that finds and
removes expired log rows. The project card shows the effective retention
duration when available. Project owners can also inspect the cutoff and
scheduled changes in **Project settings**.

### How the sweeper selects and deletes logs

1. The external scheduler starts the worker. The worker queues a scheduled run if the configured interval has elapsed and picks up queued work.
2. The worker checks each project’s effective plan and computes its retention cutoff using the server clock. It skips projects whose entitlement cannot be verified for deletion or whose retention is on hold.
3. It selects logs in that project whose server receipt timestamp, `created_at`, is strictly earlier than the cutoff. A log at the cutoff is kept during that pass.
4. In a dry run, it counts candidate logs. In a delete run, one worker deletes eligible logs in bounded batches, rechecks the project’s entitlement before each batch, and records committed deletions. If a run stops at a cap or is interrupted, the next run reevaluates the remaining logs.

For example, with a 30-day window evaluated at noon UTC on December 1, the
cutoff is noon UTC on November 1. A log received before that cutoff can be
deleted even if its device timestamp differs. Cleanup happens when the worker
runs, so expired logs may remain visible until it finishes. Sweeping expired
logs leaves accepted quota totals intact, and a later plan upgrade cannot
restore deleted logs.

### Preview and monitor a sweeper run

Super Admins with recent MFA can open **SU Console → Retention sweeper** to
review settings, queue work, and inspect run history. These controls are
available to Super Admins, while project owners can view the project’s
retention policy.

1. Queue a dry run for one project or all projects. Supply a reason and enter `DRY RUN` when prompted.
2. In **Run history**, open the completed run and compare its cutoff and candidate count with the project’s expected retention. Check for skipped projects and failures.
3. For an authorized production run, use the same scope and settings, provide the reason, and enter `DELETE LOGS`. Check the run’s status and committed deletion count after the worker processes it.

| Run or status | What it means |
| --- | --- |
| Dry run | Counts eligible rows for one project or all projects without deleting them. Candidate totals reflect the time of the preview. |
| Delete run | Permanently deletes eligible rows when deletion is enabled. A successful dry run matching the current settings and covering the requested scope must have completed within the last 24 hours. |
| Queued or running | The external worker claims the request. Use the heartbeat and elapsed time to monitor progress. |
| Partial, stopped, or failed | Check the run details for caps, skipped projects, errors, and committed deletions. Earlier committed batches remain deleted. |

A scheduled run stays in dry-run mode when the **Dry-run only** setting is
enabled or when recent all-project dry-run evidence is missing. With deletion
enabled and matching evidence, scheduled runs can delete logs. Review the run
history for candidate counts, committed deletions, skipped projects, batch
counts, and failure details.

## Authentication

### Installation authentication

Android, iOS, macOS, and Windows use installation authentication by default:

1. The API key registers the installation through
   `POST /api/installations/register`.
2. The backend returns a short-lived installation token.
3. The token is stored using platform secure storage.
4. Ingestion uses `Authorization: Installation <token>` and `X-App-Version`.
5. The package refreshes the token before expiration.

Only one registration or refresh runs at a time, even when several events
trigger delivery concurrently. If authentication fails while offline, queued
logs stay on the device and authentication is attempted later. A revoked
installation does not fall back to the API key because that would bypass
revocation.

### Direct API-key authentication

Linux and web currently use `Authorization: ApiKey <project-api-key>`.
Installation authentication can be disabled explicitly on any platform:

```dart
await SimpleAppLogger.init(
  key: 'your-project-api-key',
  useInstallationAuth: false,
);
```

## Platform setup

### Android

Use the Android minimum SDK and build toolchain required by your resolved
Flutter plugins. Avoid restoring secure-storage shared preferences from Android
backup because restored values may not match the device Keystore key. Follow
the `flutter_secure_storage` Android backup guidance in the host application.

### iOS

Installation tokens use the iOS Keychain. No additional package-specific setup
is required.

### macOS

No Keychain Sharing entitlement is required with the default configuration.
Installation credentials are stored in the app's private Keychain. A sandboxed
macOS app needs outbound network access to reach App Logger. Enable Keychain
Sharing only for an explicitly configured shared access group, which requires
signing with an Apple development or distribution certificate.

If Keychain persistence is unavailable at runtime, the current process can use
an in-memory token, but it may register again after restart.

### Windows

No additional configuration is required for the secure-storage `read`,
`write`, and `delete` operations used by this package.

### Linux

Linux currently uses direct API-key authentication. Hive uses the application
documents directory for durable queues.

### Web

Web currently uses direct API-key authentication and stores queues in IndexedDB.
Browser credentials are accessible to the user and can be exposed by
cross-site scripting, so use a tightly scoped key and strict backend limits.

## Device and application metadata

The package automatically registers the persistent `instance_id`, reported
device identifier when available, device name and model, platform, application
version, and UTC initialization time.

The reported device identifier can be unavailable. On web the SDK relies on
its own installation ID. The installation ID is generated locally and kept in
app preferences. Clearing that storage can replace the ID. An installation ID
can be sent to separate projects, where the API scopes the device record.

Call `getInstanceId()` after `init()`.

```dart
final instanceId = SimpleAppLogger.getInstanceId();
```

## Update device metadata

```dart
await SimpleAppLogger.updateDevice({
  'name': 'Jeffrey’s MacBook',
  'language': 'en',
  'app_version': '2.4.1',
});
```

Supported backend fields include `device_id`, `name`, `model`, `platform`,
`language`, `app_version`, and `device_version`. The SDK sends the map to
`PUT /api/devices/{instance_id}`. Updating `app_version` here changes stored
device metadata. To change the version used in installation authentication,
supply `appVersion` to `init()`.

## Custom fields

A custom field is a named piece of metadata your app sets on an App Logger
installation. Use it to compare cohorts such as free and premium subscriptions,
QA and production builds, or experiment groups. App Logger stores the field's
name and type once per project and stores a separate value for each installation.

Use a custom field for the installation’s current context. Use a log action for
something that happened at a particular time, such as `checkout_opened`. See [Monitoring actions](#monitoring-actions).
Changing a custom field replaces its value for that installation. Dashboard
filters use the current value, including when you look at older logs. Record
historical changes as log events if you need to see when the value changed.

### Create and set a field

1. Pick a stable field name and type. For example, use `subscription_plan` with type `text` and values such as `free` and `premium`.
2. Initialize the SDK with your project key. Run the app online so App Logger can register the installation, then confirm it appears under **Devices**.
3. Call `setCustomField()` when you know the value, such as after loading the subscription. The first successful write creates the project field definition and saves the installation's value.
4. Call the same method with the same name when the value changes. For shared installations, send the appropriate value when the signed-in account changes or signs out if the field represents account state.

```dart
import 'package:simple_app_logger/simple_app_logger.dart';

Future<void> updateSubscriptionContext({
  required bool isPremium,
  required int accountAgeDays,
}) async {
  await SimpleAppLogger.setCustomField(
    fieldName: 'subscription_plan',
    value: isPremium ? 'premium' : 'free',
  );

  await SimpleAppLogger.setCustomField(
    fieldName: 'account_age_days',
    value: accountAgeDays.toString(),
    type: 'number',
  );
}
```

Call `updateSubscriptionContext()` from your app after initialization and once
the installation has registered. If the first write was rejected because the
installation had not registered yet, send it again once the installation
appears in **Devices**.

### Field types and values

Pass every `value` as a Dart string. The API stores the value as text and
keeps the type chosen when the field was first created. Use consistent string
formats across app versions. Field names support up to 100 characters and
values support up to 255 characters.

| Type | Example field | Example value |
| --- | --- | --- |
| `text` (default) | `subscription_plan` | `'premium'` |
| `number` | `account_age_days` | `'120'` |
| `date` | `trial_start_date` | `'2026-09-01'` |
| `email` | `support_contact` | `'support@example.com'` |
| `boolean` | `beta_enabled` | `'true'` |

Use the exact same spelling and casing for each field name. If you need a
different type after the field exists, use a new field name and migrate your
filters. Prefer non-sensitive values such as `premium` or `beta` for grouping.

### View and filter custom fields in the dashboard

- **Filter Overview.** Open the project’s **Overview** and select **Filter by custom fields** beside the date controls. Under **Custom Fields**, select **Add**, choose `subscription_plan`, enter `premium`, and select **Apply filters**. The overview uses the selected date range and the matching installations.
- **Filter Devices.** In **Devices**, open **Filter**, add the field and value under **Custom Fields**, and select **Apply filters**. Choose a date range with activity if the list is empty.
- **Show a field as a column.** In **Devices**, open **Display options** and switch to table view. Open **Choose table columns**, select `subscription_plan`, and select **Apply**. A dash means the value is missing or temporarily unavailable. In device grouping, the column can show multiple distinct values from the same device’s installations.

Value filters match case-insensitive text substrings. For example, `prem`
can match `premium`. Adding a second field narrows the results to installations
that match both filters. Number and date fields use the same text matching as other fields.

### Troubleshoot custom fields

| Symptom | What to check |
| --- | --- |
| The field is missing in the dashboard | Verify that the project key matches the open project, the installation appears in **Devices**, and the write has succeeded. Refresh or reopen the project to reload definitions. |
| The update returns without showing a value | `setCustomField()` returns `Future<void>`. Check the Devices table or enable `apiLog` in a diagnostic build to inspect the API response. |
| The API rejects the request | Verify `custom_fields:write`, the field type, and installation registration. Initial HTTP 4xx responses require correcting the issue and sending the write again. |
| The filter matches fewer installations than expected | Check the selected period and field name. Installations that have never reported the field are excluded when filtering by it. |

## Using the dashboard

Open the project you used for SDK initialization.

| Screen | What you can do |
| --- | --- |
| **Overview** | Choose a day or month, switch between device and installation grouping, review totals and platform breakdowns, and filter by custom fields. |
| **Devices** | Search by device name, apply filters, switch between cards and table, and open a device's logs. Select its action count to see retained action history. |
| **Device logs** | Search by message or log ID, filter the timeline, and inspect individual events and device information. |
| **Users By Country** | Review device activity by country for the selected period and open the associated devices. |
| **View Actions** | Review [monitored actions](#monitoring-actions) recorded through `action:` and open the devices associated with an action. |
| **Top Errors** | Find recurring error messages and open affected device logs. Use the unhandled-errors view for automatically captured Flutter or Dart errors. |
| **Usage** | Where Usage is enabled, project owners and admins can inspect ingestion totals and daily allowance. |

## Review status

```dart
final shouldPromptForReview = await SimpleAppLogger.shouldReview();

if (shouldPromptForReview) {
  // Show the application's review prompt.
}
```

`shouldReview()` calls `GET /api/instances/{instance_id}`. When the API finds
a pending review marker, it deletes that marker and returns `Record found`.
The SDK then returns `true`. Call it when the host app is ready to act on a
one-time prompt. It returns `false` for a missing marker, inactive SDK,
authorization error, or failed request.

## Flush and lifecycle handling

Call `flush()` when entering a lifecycle state where the application may soon
stop receiving execution time:

```dart
class LoggerLifecycleObserver extends WidgetsBindingObserver {
  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.paused ||
        state == AppLifecycleState.detached) {
      SimpleAppLogger.flush();
    }
  }
}
```

`flush()` attempts authentication, device initialization, failed-request
delivery, and log delivery. A flush can finish with logs still queued because
the app is offline, the server requested a pause, or background execution
ended. Standard SDK calls do not guarantee delivery before the OS terminates
the app.

Call `dispose()` only when the logger will no longer be used in the process:

```dart
await SimpleAppLogger.dispose();
```

Disposal cancels connectivity monitoring, attempts a final flush, stops batch
timers, restores previously installed error handlers, and closes the
authentication HTTP client and this SDK's queue boxes. Unsent entries remain
on disk in their current scope. To resume logging, await `init()` again.

## Recommended production configuration

```dart
await SimpleAppLogger.init(
  key: const String.fromEnvironment('APP_LOGGER_API_KEY'),
  batchSize: 25,
  flushInterval: const Duration(seconds: 5),
  maxQueuedLogs: 5000,
  useInstallationAuth: true,
);
```

Configure the backend to restrict bootstrap-key scopes, enforce rate limits,
optionally allowlist application versions, monitor rejected ingestion, and
revoke compromised keys or installations promptly.

## Troubleshooting

### Metadata write failures

`updateDevice()` and `setCustomField()` attempt a write
immediately. Network failures and transient responses can enter a separate
persistent failed-request queue that recovery replays before queued logs.
Initial HTTP 4xx responses are not placed in that queue. These methods return
`Future<void>`, so use API diagnostics or verify the data in the dashboard
when you need to diagnose a rejected write. Resend a device or custom-field update that was
rejected before device registration completed.

### Initialization throws `ArgumentError`

Check that the API key is non-empty and the queue settings meet the limits in
[Configuration](#configuration).

### Logs remain queued

Confirm that:

- The API key is active and has the required scopes.
- The backend supports the current platform and application version.
- Device initialization succeeds.
- The application can reach `https://api.app-logger.com`.

### Installation registration returns `403`

The project API key must grant `installations:issue` and all four scopes the
SDK requests for installation tokens, even if your app only sends logs:

- `devices:write`
- `instances:write`
- `logs:write`
- `custom_fields:write`

Some scope or version validation failures return HTTP 400.

### Installation registration returns `409`

The installation was revoked. Restore or replace it through backend
administration; the SDK intentionally does not bypass revocation.

### macOS repeatedly registers after restart

Verify that Keychain access is available to the application and that the app's
bundle identifier has not changed. If the application explicitly uses a shared
Keychain access group, verify its signing certificate and Keychain Sharing
entitlement, then rebuild the host application.

### Batches are rejected

Keep `batchSize` between 1 and 50. Check that messages are non-empty and any
`action:` value is at most 100 characters.

## Data handling and diagnostics

The SDK stores pending log messages and failed-request bodies locally. Pass
only the data needed for diagnosis. Avoid passwords, tokens, and sensitive
personal data in log messages, stack traces, and custom field values. The
installation token uses the platform's secure storage on supported platforms.

`apiLog` formats request and response diagnostics and redacts recognized
credential keys. Message text, identifiers, and other payload data can still
appear in diagnostic output. Keep the callback scoped to a trusted diagnostic
channel and leave it unset in ordinary production builds.

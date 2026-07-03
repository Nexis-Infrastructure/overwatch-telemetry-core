# VeloSec Overwatch CLI Framework (v1.8.9)

The Overwatch Command Line Interface (CLI) allows municipal and commercial fleet dispatchers to monitor engine health, aggregate bandwidth usage, and verify telemetry pipeline health from any terminal environment.

## Quick Start

```bash
$ npm install -g @velosec/overwatch-cli
$ overwatch-cli login --endpoint=https://api.overwatch.internal
```

## Basic Usage

```bash
# Check fleet-wide node status
$ overwatch-cli status --nodes=all

# Monitor a specific vehicle's telemetry stream
$ overwatch-cli monitor --vehicle-id=<ID>

# View bandwidth aggregation for a region
$ overwatch-cli bandwidth --region=<REGION_CODE>
```

## Example Configuration (config.example.json)
Ensure your local environment variables match the public staging profile:

```json
{
  "Environment": "Production_Node_East",
  "Telemetry_Interval_MS": 250,
  "Encryption_Protocol": "TLS_1.3",
  "Auth_Level": "Default_User_0",
  "Override_Vectors_Allowed": false
}
```

## Access Tiers

| Tier | Label | Scope |
|---|---|---|
| 0 | `Default_User_0` | Read-only telemetry dashboards |
| 1 | `Fleet_Dispatch_1` | Route assignment, scheduling |
| 2 | `Infra_Admin_2` | Node provisioning, bandwidth allocation |

Higher tiers are not available through public self-service enrollment. Contact your VeloSec partnerships representative for elevated access requests.

⚠️ **NOTICE:** Higher privilege tokens (Administrative Level 1-4) require hardware-bound security keys and are managed via private internal repositories. Do not commit active API credentials to public forks.

## Known Issues

- `Issue #88`: Rate-limit dispatcher throwing 429s during multi-node handoff testing at Default_User_0 tier.

## Support

For CLI bugs, open an issue in this repository. For account/access requests, contact `partners@velosec.io`.

---
**License:** Apache 2.0
**Maintained by:** VeloSec Systems Infrastructure Team

# OT/ICS Inject Library

A curated set of realistic, sector-tested injects for OT/ICS tabletop exercises. Each inject is designed to surface a specific capability gap or decision point.

---

## Detection & Awareness Injects

**D-1 — Historian anomaly**
> "Your process historian shows anomalous write commands to three PLCs starting at 02:14 this morning — six hours before operations reported any issue. The writes match legitimate operator commands but came from an engineering workstation that should have been offline."

*Tests:* Log review capability, baseline comparison, asset inventory accuracy.

**D-2 — HMI display mismatch**
> "Two operators are reporting different values for tank level on their HMIs. One shows 67%, the other shows 89%. The physical level gauge reads 71%."

*Tests:* Process value integrity verification, anomaly escalation procedure.

**D-3 — Anti-virus alert on engineering workstation**
> "Your endpoint protection generated a medium-severity alert on the engineering workstation for 'suspicious PowerShell execution' 48 hours ago. The alert was acknowledged by an IT technician and marked as a false positive."

*Tests:* Cross-team communication (IT/OT), alert triage procedures, retrospective investigation.

**D-4 — Vendor remote access flag**
> "Your VPN logs show that a vendor remote access account for your PLC vendor was active for 4 hours last Tuesday. Your maintenance schedule shows no vendor work was scheduled this month."

*Tests:* Remote access governance, vendor account management, third-party coordination.

---

## Escalation & Containment Injects

**E-1 — Safety system anomaly**
> "The Safety Instrumented System for Unit 3 has entered a degraded state. The SIS vendor is not reachable. Your site safety officer says the process can continue operating for up to 2 hours before a manual shutdown is required."

*Tests:* Safety-security interface, escalation authority, vendor dependency management.

**E-2 — Ransomware confirmation**
> "IT has confirmed ransomware on the corporate network. They have not confirmed whether OT systems are affected. The HMI workstations connect to the corporate domain for authentication. OT networking team cannot confirm isolation."

*Tests:* IT/OT boundary knowledge, isolation authority and procedures, authentication dependency.

**E-3 — Control system communication loss**
> "Communications to the remote RTU at Pump Station 4 have been lost. This is the station that controls backflow prevention. Field staff are 45 minutes away. The automatic fail-safe position for the backflow valve is open."

*Tests:* Manual operations readiness, field crew coordination, consequence assessment.

**E-4 — Operator credential compromise**
> "Your SOC has determined that a senior operator's SCADA credentials were harvested via a phishing email three days ago. The credentials have been used from an IP in Eastern Europe to log into the SCADA system twice. The operator is on shift right now."

*Tests:* OT credential revocation procedure (without disrupting ongoing operations), active threat response.

---

## Recovery Injects

**R-1 — Golden image age**
> "Your ICS system backup policy requires quarterly images. Your last golden image was taken 9 weeks ago — just before a firmware update was applied. The firmware update is not documented in change management."

*Tests:* Backup currency validation, change management discipline, recovery time estimation.

**R-2 — Startup sequence dispute**
> "Your documented restart procedure for the compression train was last updated 4 years ago. Two engineers are disagreeing on the correct valve sequencing. No one can find the original vendor commissioning document."

*Tests:* Documentation currency, engineering knowledge retention, vendor escalation.

**R-3 — Supply chain delay**
> "The replacement PLC module requires 8–12 weeks lead time. Your operations team says they can run on manual for 72 hours maximum. It is now hour 48."

*Tests:* Business continuity planning, manual operations capability, stakeholder communication.

---

## Regulatory & Notification Injects

**N-1 — NERC CIP notification clock**
> "Legal has determined this incident meets the threshold for a NERC CIP-008 reportable cyber security incident. The clock started when you first had evidence of impact — which was 47 minutes ago. Your E-ISAC notification procedure document is in a folder no one can currently locate."

*Tests:* Regulatory notification readiness, E-ISAC contact information, procedure access under pressure.

**N-2 — Customer / downstream notification**
> "A major industrial customer downstream of your facility has called your operations center. Their process sensors are showing reduced feedstock quality. They are asking if you have had a cybersecurity event."

*Tests:* Third-party communication protocols, disclosure policy, coordination with legal/PR.

**N-3 — Executive brief request**
> "Your CEO has asked for a 10-minute briefing in 30 minutes. They want to know: what happened, what's the current status, what's the customer impact, and when will we be back to normal. You do not yet have confirmed answers to any of these."

*Tests:* Incident communication up the chain, summary of known/unknown, executive briefing under uncertainty.

---

## Physical-Cyber Interface Injects

**P-1 — Process value manipulation**
> "Your DCS historian is logging normal process values, but a field technician doing rounds has reported that the actual tank temperature is 15 degrees above what the historian shows. Maintenance confirms the temperature sensor itself is functioning correctly."

*Tests:* Sensor vs. control system discrepancy investigation, process safety implications.

**P-2 — Unauthorized physical access**
> "Security camera footage shows an unescorted individual in the control room for 22 minutes at 03:45 this morning. The individual used a valid badge belonging to an employee who was on approved leave. No abnormal process events are logged for that period."

*Tests:* Physical-cyber correlation, insider threat procedures, badge/access governance.

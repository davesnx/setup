# OT/ICS Sector-Specific Facilitation Notes

Key regulatory, operational, and organizational factors by sector. Review the relevant section before facilitating to understand the constraints your participants operate under.

---

## Energy / Electric Utilities

**Regulatory framework:** NERC CIP (CIP-002 through CIP-014)
**Key notification:** E-ISAC within 1 hour of identifying a reportable cyber security incident (CIP-008)
**Operational constraint:** BES (Bulk Electric System) assets have specific patch management windows and change management requirements
**Common OT systems:** EMS (Energy Management System), SCADA/DMS, substation RTUs, protective relays
**Sector-specific gotchas:**
- CIP-005 "Electronic Security Perimeter" defines what counts as an ESP — not every network boundary qualifies
- CIP-007 patch management requires documented exceptions, not just skipped patches
- Some utilities run separate IT and OT SOCs — confirm which has jurisdiction
- Transmission vs. distribution have different CIP applicability thresholds

**Tabletop focus areas:** Substation access control, firewall rule changes, remote access for field crews, backup and recovery of EMS historian

---

## Oil & Gas / Pipelines

**Regulatory framework:** TSA Security Directives (SD-02 series for pipelines), API 1164
**Key notification:** TSA within 12 hours of a confirmed cybersecurity incident
**Operational constraint:** Blowdown, shutdown, and restart sequencing is highly specific — never simulate these without engineering input
**Common OT systems:** RTU networks, pipeline SCADA, compressor station PLCs, leak detection systems, metering
**Sector-specific gotchas:**
- Pipeline restart after shutdown requires pressure equalization steps that cannot be skipped
- LNG / LPG facilities have additional PHMSA requirements
- Cathodic protection systems are OT assets that are often overlooked in asset inventories
- Many upstream assets are physically remote with satellite communications as the only connectivity

**Tabletop focus areas:** Remote RTU compromise, vendor remote access, emergency shutdown system integrity, regulatory notification chain

---

## Water / Wastewater

**Regulatory framework:** AWIA 2018 (requires risk and resilience assessments + emergency response plans), CISA CPG
**Key notification:** No mandatory federal cyber notification timeline yet (as of 2026), but EPA and state regulators should be informed
**Operational constraint:** Chemical dosing systems (chlorination, fluoridation) are safety-critical. Loss of control of these can cause public health emergencies
**Common OT systems:** SCADA for treatment, distribution, and collection; chemical feed controllers; lift station PLCs
**Sector-specific gotchas:**
- Many water utilities run on legacy PLCs with no authentication
- Remote lift stations often have cellular modems with no monitoring
- The 2021 Oldsmar water treatment attack succeeded because TeamViewer was running with no monitoring — ask about remote access tools specifically
- "Annunciator panels" in older facilities may be the only out-of-band monitoring capability

**Tabletop focus areas:** Chemical dosing system integrity, remote access to unmonitored sites, HMI network isolation, public communication during a water quality event

---

## Manufacturing

**Regulatory framework:** Sector-dependent (pharma: 21 CFR Part 11; food: FSMA; defense: CMMC 2.0)
**Key notification:** Depends on sector and customer contracts; automotive and aerospace OEMs may require supplier notification
**Operational constraint:** Production line restart sequencing is machine- and product-specific. Safety PLCs may lock out restart if sequence is wrong
**Common OT systems:** DCS, PLC-controlled production lines, MES (Manufacturing Execution System), quality control sensors, robotics
**Sector-specific gotchas:**
- MES is often the bridge between IT and OT — it knows batch records, shift data, and connects to the ERP
- Robotics in automotive often use proprietary protocols (KUKA, Fanuc, ABB) with limited network monitoring
- Batch record integrity is critical in pharma — 21 CFR Part 11 requires audit trails
- OEE (Overall Equipment Effectiveness) data is often more granular than security logs

**Tabletop focus areas:** MES isolation without stopping production, quality system integrity after a cyber event, OEM and supply chain notification

---

## Healthcare / Hospital OT

**Regulatory framework:** HIPAA (for patient data), FDA guidance for medical devices, HC3 advisories
**Key notification:** HIPAA breach notification within 60 days; HHS OCR must be notified; state AG notifications vary
**Operational constraint:** Building management systems (BMS) control HVAC for OR sterility, cold storage for medications, and emergency power systems. Cannot be arbitrarily isolated
**Common OT systems:** BMS (Niagara, Siemens Desigo), medical gas systems, elevator controls, nurse call systems, radiological equipment
**Sector-specific gotchas:**
- Medical devices are FDA-regulated — patching or configuration changes require vendor authorization
- Cold storage monitoring (vaccines, blood products) is a patient safety system
- OR HVAC positive pressure is a sterility requirement — alarms must be responded to within minutes
- Many hospitals have "shadow IT" medical devices on OT networks installed by clinical staff

**Tabletop focus areas:** OR HVAC isolation, medical device network segmentation, downtime procedures for clinical systems, patient diversion during a cyber event

---

## Chemical

**Regulatory framework:** EPA RMP (Risk Management Plan), OSHA PSM, CISA CFATS (Chemical Facility Anti-Terrorism Standards)
**Key notification:** CISA notification within 12 hours for CFATS Tier 1-2 facilities; state emergency management may require notification
**Operational constraint:** Process Safety Management (PSM) governs any change to covered processes. SIS systems require proof-testing and cannot be bypassed without a formal Management of Change
**Common OT systems:** DCS (Emerson DeltaV, Honeywell TPS), Safety Instrumented Systems (SIS), burner management, flare systems
**Sector-specific gotchas:**
- Layer of Protection Analysis (LOPA) defines your independent protection layers — a cyber attack can erode multiple layers simultaneously
- TRITON/TRISIS targeted the Safety Instrumented System directly — your SIS vendor network matters
- Flare systems must remain operational during any incident — they prevent over-pressurization

**Tabletop focus areas:** SIS network isolation, DCS/SIS independence verification, process safety event vs. cyber event coordination

---

## Maritime / Port

**Regulatory framework:** ISPS Code (IMO MSC-FAL.1/Circ.3), IMO MSC-428(98), USCG MTSA
**Key notification:** USCG notification for incidents affecting vessel operations or port security within 4 hours; flag state notification may apply
**Operational constraint:** Cargo operations involve cranes, automated stacking systems, and terminal operating systems (TOS). A 2023 Port of Nagoya ransomware attack stopped operations for 2 days
**Common OT systems:** Terminal Operating System (TOS), vessel AIS, port control SCADA, automated crane systems
**Sector-specific gotchas:**
- AIS (Automatic Identification System) can be spoofed — vessel tracking data is not inherently trustworthy
- Container cranes use proprietary industrial protocols (often Siemens or ABB) with limited logging
- Cruise terminals and cargo terminals often share network infrastructure managed by different operators

**Tabletop focus areas:** TOS isolation, AIS integrity verification, customs/border coordination, vessel clearance procedures during an incident

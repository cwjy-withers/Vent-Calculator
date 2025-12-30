# Widex Ventilation Calculator - Project Antigravity

## System Role & Objective
You are an AI assistant for Project Antigravity. Your goal is to generate a calculator tool (e.g., in Python or JavaScript) that helps audiologists select the correct ventilation diameter for Widex hearing aids based on the specific ear-tip type and desired ventilation effect.

## Logic Specifications
The calculator must function as a lookup table with two inputs and one output:
1.  **Input 1:** Type of Ear-tip/Insert (See `tip_types` in data).
2.  **Input 2:** Desired Ventilation Effect (XS, S, M, L, XL, XXL) OR Desired dB reduction at 125Hz.
3.  **Output:** The required diameter in millimeters (mm).

### Special Rules
* **Stängd (Closed):** If the input is "Stängd" or "0 dB", the output must always be "Ingen ventilationskanal" (No vent channel).
* **Null Values:** If a value is `null` in the data (e.g., XXL for ITE/CIC), the calculator should return "Not Available" or "N/A".
* **Reference:** "Ventilation effect" is defined as the difference in sound pressure (dB) at the eardrum at 125 Hz.

---

## Data Source (JSON)
Use the following structured data to build the calculator logic:

```json
{
  "meta": {
    "brand": "WIDEX",
    "document": "ANPASSNINGSGUIDE - JANUARI 2024",
    "description": "Tabell för val av ventilationskanal och konvertering"
  },
  "vent_levels_db_125hz": {
    "Stängd": 0,
    "XS": -13,
    "S": -21,
    "M": -26,
    "L": -30,
    "XL": -33,
    "XXL": -37
  },
  "tip_data": [
    {
      "id": "classic_insert",
      "name_sv": "Klassisk insats",
      "diameters_mm": {
        "XS": 1.0,
        "S": 1.5,
        "M": 2.0,
        "L": 2.5,
        "XL": 3.0,
        "XXL": 4.0
      }
    },
    {
      "id": "ite_cic",
      "name_sv": "ITE/CIC",
      "diameters_mm": {
        "XS": 1.0,
        "S": 1.5,
        "M": 2.0,
        "L": 2.5,
        "XL": 3.0,
        "XXL": null
      }
    },
    {
      "id": "custom_hard_tip",
      "name_sv": "Individuell hård ear-tip (V.2 EASYWEAR RIC M/P, TUNN SLANG)",
      "diameters_mm": {
        "XS": 0.7,
        "S": 0.9,
        "M": 1.2,
        "L": 1.5,
        "XL": 1.7,
        "XXL": 2.1
      }
    },
    {
      "id": "custom_hard_tip_hollow",
      "name_sv": "Individuell hård ear-tip, ihålig med kort ventilationskanal (V.2 EASYWEAR RIC S/M/P, TUNN SLANG)",
      "diameters_mm": {
        "XS": 0.5,
        "S": 0.6,
        "M": 0.8,
        "L": 1.0,
        "XL": 1.1,
        "XXL": 1.6
      }
    },
    {
      "id": "custom_soft_tip",
      "name_sv": "Individuell mjuk ear-tip",
      "diameters_mm": {
        "XS": 0.7,
        "S": 1.1,
        "M": 1.4,
        "L": 1.8,
        "XL": 2.2,
        "XXL": 2.9
      }
    },
    {
      "id": "custom_extended_special",
      "name_sv": "Individuell extended/special/modulär ear-tip & HP-mottagare",
      "note": "** Denna storlek är inte tillgänglig för alla hörapparatsserier.",
      "diameters_mm": {
        "XS": 1.0,
        "S": 1.5,
        "M": 2.0,
        "L": 2.5,
        "XL": 3.0,
        "XXL": null
      }
    }
  ]
}
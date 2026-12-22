"""Mock data in the final response shape. Replace with real logic phase by phase."""
from app.schemas import Scheme

SCHEMES = [
    Scheme(id="scheme_mudra_shishu", name="PM Mudra Yojana (Shishu)", category="credit",
           benefit="Collateral-free micro-enterprise loan (mock text)",
           documents=["id_proof", "address_proof", "business_plan", "bank_account"],
           how_to_apply="Bank branch, NBFC-MFI or online portal",
           source_url="https://example.org/mudra", last_verified="2026-12-01"),
    Scheme(id="scheme_ssy", name="Sukanya Samriddhi Yojana", category="savings",
           benefit="Savings account for a girl child (mock text)",
           documents=["birth_certificate", "guardian_id", "address_proof"],
           how_to_apply="Post office or authorised bank",
           source_url="https://example.org/ssy", last_verified="2026-12-01"),
    Scheme(id="scheme_apy", name="Atal Pension Yojana", category="pension",
           benefit="Guaranteed pension after 60 (mock text)",
           documents=["id_proof", "bank_account", "mobile_number"],
           how_to_apply="Bank branch or net banking",
           source_url="https://example.org/apy", last_verified="2026-12-01"),
]

CHECKLIST_STEPS = [
    "Collect the listed documents",
    "Visit the office or portal given",
    "Fill the application form",
    "Submit and keep the acknowledgement",
    "Follow up after the stated processing time",
]

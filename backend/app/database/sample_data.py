from datetime import UTC, datetime

SAMPLE_RECORDS = {
    "users": [
        {
            "id": "demo-company-admin",
            "name": "Riley Example",
            "email": "riley.admin@rudrants.example",
            "email_normalized": "riley.admin@rudrants.example",
            "role": "COMPANY_ADMIN",
            "status": "active",
        },
        {
            "id": "demo-client-user",
            "name": "Jordan Sample",
            "email": "jordan.client@sampleco.example",
            "email_normalized": "jordan.client@sampleco.example",
            "role": "CLIENT",
            "status": "active",
        },
        {
            "id": "demo-employee-user",
            "name": "Taylor Demo",
            "email": "taylor.employee@rudrants.example",
            "email_normalized": "taylor.employee@rudrants.example",
            "role": "EMPLOYEE",
            "status": "active",
        },
    ],
    "companies": [
        {
            "id": "demo-company",
            "name": "Rudrants Sample Organization",
            "slug": "rudrants-demo",
            "industry": "Software services",
            "status": "active",
        }
    ],
    "departments": [
        {
            "id": "demo-department-engineering",
            "name": "Engineering",
            "name_normalized": "engineering",
            "manager_user_id": "demo-employee-user",
        }
    ],
    "roles": [
        {
            "id": "demo-role-company-admin",
            "name": "COMPANY_ADMIN",
            "description": "Sample company workspace administrator role.",
            "permission_keys": ["company.dashboard.read", "projects.read"],
        }
    ],
    "permissions": [
        {
            "id": "demo-permission-project-read",
            "key": "projects.read",
            "description": "Read projects in the sample organization.",
        }
    ],
    "user_sessions": [
        {
            "id": "demo-revoked-session",
            "user_id": "demo-company-admin",
            "token_hash": "sample-only-revoked-token-hash",
            "status": "revoked",
            "revoked_at": datetime(2026, 12, 26, tzinfo=UTC),
            "expires_at": datetime(2030, 1, 1, tzinfo=UTC),
        }
    ],
    "invitations": [
        {
            "id": "demo-accepted-invitation",
            "email": "new.member@rudrants.example",
            "token_hash": "sample-only-consumed-invitation-hash",
            "role": "EMPLOYEE",
            "status": "accepted",
            "expires_at": datetime(2030, 1, 1, tzinfo=UTC),
        }
    ],
    "audit_logs": [
        {
            "id": "demo-audit-company-created",
            "actor_user_id": "demo-company-admin",
            "action": "company.demo_record_seeded",
            "resource_type": "company",
            "resource_id": "demo-company",
        }
    ],
    "clients": [
        {
            "id": "demo-client",
            "company_name": "SampleCo Technologies",
            "primary_contact_user_id": "demo-client-user",
            "status": "active",
            "industry": "Technology",
        }
    ],
    "client_contacts": [
        {
            "id": "demo-client-contact",
            "client_id": "demo-client",
            "name": "Jordan Sample",
            "email": "jordan.client@sampleco.example",
            "email_normalized": "jordan.client@sampleco.example",
            "role": "Primary contact",
        }
    ],
    "client_requests": [
        {
            "id": "demo-client-request",
            "client_id": "demo-client",
            "requested_by": "demo-client-user",
            "title": "Sample reporting dashboard",
            "description": "Illustrative request for a project reporting dashboard.",
            "status": "UNDER_REVIEW",
        }
    ],
    "proposals": [
        {
            "id": "demo-proposal",
            "client_id": "demo-client",
            "request_id": "demo-client-request",
            "title": "Sample reporting dashboard proposal",
            "status": "SENT",
            "currency": "INR",
            "estimated_amount": 450000,
        }
    ],
    "quotations": [
        {
            "id": "demo-quotation",
            "proposal_id": "demo-proposal",
            "client_id": "demo-client",
            "status": "PENDING",
            "currency": "INR",
            "amount": 450000,
        }
    ],
    "contracts": [
        {
            "id": "demo-contract",
            "client_id": "demo-client",
            "project_id": "demo-project",
            "title": "Sample statement of work",
            "contract_type": "SOW",
            "status": "DRAFT",
        }
    ],
    "client_activities": [
        {
            "id": "demo-client-activity",
            "client_id": "demo-client",
            "actor_user_id": "demo-company-admin",
            "action": "Sample client record reviewed.",
        }
    ],
    "projects": [
        {
            "id": "demo-project",
            "client_id": "demo-client",
            "name": "Sample analytics workspace",
            "status": "IN_PROGRESS",
            "progress": 35,
            "budget": 450000,
            "currency": "INR",
        }
    ],
    "project_members": [
        {
            "id": "demo-project-member",
            "project_id": "demo-project",
            "user_id": "demo-employee-user",
            "role": "PROJECT_MANAGER",
        }
    ],
    "milestones": [
        {
            "id": "demo-milestone",
            "project_id": "demo-project",
            "title": "Requirements review",
            "status": "IN_PROGRESS",
            "sort_order": 1,
        }
    ],
    "tasks": [
        {
            "id": "demo-task",
            "project_id": "demo-project",
            "assigned_user_id": "demo-employee-user",
            "title": "Review sample requirements",
            "status": "IN_PROGRESS",
            "priority": "MEDIUM",
        }
    ],
    "deliverables": [
        {
            "id": "demo-deliverable",
            "project_id": "demo-project",
            "milestone_id": "demo-milestone",
            "title": "Requirements summary",
            "status": "PENDING_REVIEW",
        }
    ],
    "project_comments": [
        {
            "id": "demo-project-comment",
            "project_id": "demo-project",
            "author_user_id": "demo-client-user",
            "body": "Please include the reporting filters in the next review.",
        }
    ],
    "change_requests": [
        {
            "id": "demo-change-request",
            "project_id": "demo-project",
            "requested_by": "demo-client-user",
            "title": "Add a CSV export option",
            "status": "SUBMITTED",
        }
    ],
    "project_activities": [
        {
            "id": "demo-project-activity",
            "project_id": "demo-project",
            "actor_user_id": "demo-employee-user",
            "action": "Sample milestone started.",
        }
    ],
    "employees": [
        {
            "id": "demo-employee",
            "user_id": "demo-employee-user",
            "employee_number": "DEMO-001",
            "name": "Taylor Demo",
            "department_id": "demo-department-engineering",
            "designation": "Software Engineer",
            "status": "active",
        }
    ],
    "attendance": [
        {
            "id": "demo-attendance",
            "employee_id": "demo-employee",
            "date": "2026-12-24",
            "status": "PRESENT",
            "hours": 8,
        }
    ],
    "leave_requests": [
        {
            "id": "demo-leave-request",
            "employee_id": "demo-employee",
            "leave_type": "ANNUAL",
            "start_date": "2027-01-12",
            "end_date": "2027-01-13",
            "status": "SUBMITTED",
        }
    ],
    "timesheets": [
        {
            "id": "demo-timesheet",
            "employee_id": "demo-employee",
            "project_id": "demo-project",
            "work_date": "2026-12-24",
            "hours": 6,
            "status": "SUBMITTED",
        }
    ],
    "employee_documents": [
        {
            "id": "demo-employee-document",
            "employee_id": "demo-employee",
            "name": "sample-policy-acknowledgement.pdf",
            "storage_key": "demo/employee/sample-policy-acknowledgement",
            "content_type": "application/pdf",
            "size_bytes": 2048,
        }
    ],
    "performance_reviews": [
        {
            "id": "demo-performance-review",
            "employee_id": "demo-employee",
            "review_period": "2026-H2",
            "rating": 4,
            "status": "COMPLETED",
        }
    ],
    "job_seekers": [
        {
            "id": "demo-job-seeker",
            "name": "Casey Example",
            "email": "casey.candidate@sampleco.example",
            "email_normalized": "casey.candidate@sampleco.example",
            "status": "active",
        }
    ],
    "candidate_profiles": [
        {
            "id": "demo-candidate-profile",
            "candidate_id": "demo-job-seeker",
            "headline": "Junior Python Developer",
            "location": "Remote",
            "skills": ["Python", "FastAPI"],
        }
    ],
    "resumes": [
        {
            "id": "demo-resume",
            "candidate_id": "demo-job-seeker",
            "name": "sample-resume.pdf",
            "storage_key": "demo/candidates/sample-resume",
            "content_type": "application/pdf",
            "size_bytes": 4096,
        }
    ],
    "job_postings": [
        {
            "id": "demo-job-posting",
            "title": "Associate Python Developer",
            "department_id": "demo-department-engineering",
            "employment_type": "FULL_TIME",
            "status": "OPEN",
            "location": "Remote",
        }
    ],
    "job_applications": [
        {
            "id": "demo-job-application",
            "job_id": "demo-job-posting",
            "candidate_id": "demo-job-seeker",
            "status": "SUBMITTED",
        }
    ],
    "interviews": [
        {
            "id": "demo-interview",
            "job_id": "demo-job-posting",
            "candidate_id": "demo-job-seeker",
            "status": "SCHEDULED",
            "scheduled_at": "2027-01-15T10:00:00+00:00",
        }
    ],
    "interview_feedback": [
        {
            "id": "demo-interview-feedback",
            "interview_id": "demo-interview",
            "reviewer_user_id": "demo-employee-user",
            "rating": 4,
            "summary": "Sample feedback: clear communication and sound fundamentals.",
        }
    ],
    "job_offers": [
        {
            "id": "demo-job-offer",
            "application_id": "demo-job-application",
            "status": "DRAFT",
            "currency": "INR",
            "annual_compensation": 900000,
        }
    ],
    "investors": [
        {
            "id": "demo-investor",
            "name": "Morgan Sample",
            "email": "morgan.investor@sampleco.example",
            "status": "ONBOARDED",
        }
    ],
    "investment_opportunities": [
        {
            "id": "demo-investment-opportunity",
            "name": "Illustrative technology growth opportunity",
            "sector": "Enterprise software",
            "stage": "Series A",
            "status": "OPEN",
            "is_financial_commitment": False,
        }
    ],
    "investment_interests": [
        {
            "id": "demo-investment-interest",
            "investor_id": "demo-investor",
            "opportunity_id": "demo-investment-opportunity",
            "status": "REGISTERED",
            "is_financial_commitment": False,
        }
    ],
    "investor_documents": [
        {
            "id": "demo-investor-document",
            "investor_id": "demo-investor",
            "name": "sample-company-overview.pdf",
            "storage_key": "demo/investors/sample-company-overview",
            "content_type": "application/pdf",
            "size_bytes": 3072,
        }
    ],
    "investor_meetings": [
        {
            "id": "demo-investor-meeting",
            "investor_id": "demo-investor",
            "topic": "Introductory overview",
            "status": "REQUESTED",
            "requested_at": "2027-01-20T14:00:00+00:00",
        }
    ],
    "invoices": [
        {
            "id": "demo-invoice",
            "client_id": "demo-client",
            "project_id": "demo-project",
            "invoice_number": "DEMO-INV-001",
            "status": "ISSUED",
            "currency": "INR",
            "total": 150000,
            "due_date": "2027-01-30",
        }
    ],
    "payments": [
        {
            "id": "demo-payment",
            "invoice_id": "demo-invoice",
            "status": "PENDING",
            "currency": "INR",
            "amount": 50000,
            "is_real_payment": False,
        }
    ],
    "expenses": [
        {
            "id": "demo-expense",
            "description": "Sample cloud development environment",
            "category": "Infrastructure",
            "status": "PENDING_APPROVAL",
            "currency": "INR",
            "amount": 12500,
        }
    ],
    "purchase_orders": [
        {
            "id": "demo-purchase-order",
            "vendor_id": "demo-vendor",
            "purchase_order_number": "DEMO-PO-001",
            "status": "DRAFT",
            "currency": "INR",
            "total": 25000,
        }
    ],
    "vendors": [
        {
            "id": "demo-vendor",
            "name": "Example Cloud Supplies",
            "status": "ACTIVE",
            "email": "orders@example-vendor.example",
        }
    ],
    "financial_transactions": [
        {
            "id": "demo-financial-transaction",
            "transaction_type": "INCOME",
            "description": "Illustrative project revenue entry",
            "currency": "INR",
            "amount": 150000,
            "status": "RECORDED",
        }
    ],
    "support_tickets": [
        {
            "id": "demo-support-ticket",
            "client_id": "demo-client",
            "created_by": "demo-client-user",
            "subject": "Sample dashboard access question",
            "priority": "MEDIUM",
            "status": "OPEN",
        }
    ],
    "ticket_comments": [
        {
            "id": "demo-ticket-comment",
            "ticket_id": "demo-support-ticket",
            "author_user_id": "demo-employee-user",
            "body": "Sample response: the project workspace access is being reviewed.",
        }
    ],
    "notifications": [
        {
            "id": "demo-notification",
            "user_id": "demo-company-admin",
            "title": "Sample project update",
            "body": "The sample analytics workspace has a new milestone update.",
            "read_at": None,
        }
    ],
    "documents": [
        {
            "id": "demo-company-document",
            "owner_id": "demo-company-admin",
            "name": "sample-project-brief.pdf",
            "storage_key": "demo/company/sample-project-brief",
            "content_type": "application/pdf",
            "size_bytes": 5120,
        }
    ],
    "portal_records": [
        {
            "id": "demo-portal-record",
            "portal": "company",
            "owner_id": "demo-company-admin",
            "collection_name": "sample-records",
            "record_key": "sample-profile",
            "value": {"name": "Sample workspace profile"},
            "revision": 1,
        }
    ],
    "contact_messages": [
        {
            "id": "demo-contact-message",
            "name": "Avery Example",
            "email": "avery@example-contact.example",
            "email_normalized": "avery@example-contact.example",
            "subject": "Sample service enquiry",
            "message": "This synthetic contact message is for local demonstration only.",
            "status": "NEW",
        }
    ],
    "approval_requests": [
        {
            "id": "demo-approval-request",
            "requested_by": "demo-employee-user",
            "approver_user_id": "demo-company-admin",
            "resource_type": "expense",
            "resource_id": "demo-expense",
            "status": "PENDING",
        }
    ],
    "activity_logs": [
        {
            "id": "demo-activity-log",
            "actor_user_id": "demo-company-admin",
            "action": "demo.sample_data_seeded",
            "resource_type": "organization",
            "resource_id": "demo",
        }
    ],
    "demo_fixtures": [
        {
            "id": "demo-sample-fixture",
            "source": "sampleSeed",
            "data": {"description": "Synthetic sample records for local demonstrations."},
        }
    ],
}

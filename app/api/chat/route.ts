import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { message, history = [] } = await req.json()
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Invalid message' }, { status: 400 })
    }
    const reply = generateReply(message)
    return NextResponse.json({ reply })
  } catch (err) {
    console.error('Chat API error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

function generateReply(msg: string): string {
  if (/(skill|tool|tech|stack|language|know|use|work with)/i.test(msg)) {
    return `Carl's core toolkit includes:\n\n**BI & Dashboards:** Power BI, Looker Studio, Looker, Google Data Studio\n**Automation:** Google Apps Script, KNIME, SharePoint Automation, Power Automate, N8N\n**Data & Query:** SQL (Snowflake, PostgreSQL), Python\n**Enterprise:** SAP Ariba, SAP HANA S/4, SharePoint, Zabbix\n**Productivity:** Excel (Advanced), Google Workspace, Microsoft 365\n\nHe has 3+ years of hands-on experience delivering across all these platforms.`
  }
  if (/(experience|work|job|company|year|history|background)/i.test(msg)) {
    return `Carl has 3+ years of experience:\n\n▸ **Asti Business Services** (Feb 2026–Present) — Data Analyst, Innovation Product Group\n▸ **Asti Business Services** (Feb 2025–Feb 2026) — Accounting Assistant (Analyst)\n▸ **Asti Business Services** (Oct 2024–Feb 2025) — Data Analyst, Business Intelligence\n▸ **NTA Energy Solutions** (Feb 2024–Sep 2024) — Technical Support Specialist\n▸ **Ibiden Philippines** (Jul 2023–Jan 2024) — Cadet Engineer\n\nCross-domain background: finance, BI, SCADA/energy, and IT support.`
  }
  if (/(project|case|pipeline|portfolio|built|build)/i.test(msg)) {
    return `Carl's key projects:\n\n📊 **Power BI KPI Dashboard** — Real-time leadership visibility into operational KPIs\n⚙️ **Financial Workflow Automation** — KNIME + SAP pipelines; 80%+ efficiency gain\n📈 **Looker Studio Finance Dashboard** — Invoice aging, payment status, SLA compliance live\n🎯 **SharePoint Ticket & QA/QC System** — Replaced 100% of manual Excel workflows\n\nClick each pipeline card above for the full INPUT → PROCESS → OUTPUT breakdown!`
  }
  if (/(hire|available|freelance|rate|price|cost|contract|work together)/i.test(msg)) {
    return `Carl is currently **available for work** ✅\n\n**Services:** BI dashboards, data analysis, workflow automation, reporting systems, VA support.\n\n**Remote-ready:** Based in Apalit, Pampanga, Philippines — comfortable async across time zones.\n\n**Response time:** Within 24 hours.\n\nScroll down to the **Contact** section to get in touch!`
  }
  if (/(power bi|looker|dashboard|report|visualization|kpi)/i.test(msg)) {
    return `Dashboard development is one of Carl's strongest specialties:\n\n▸ **Power BI** — Data modeling, DAX measures, live KPI dashboards, automated refresh\n▸ **Looker Studio** — Finance dashboards, SLA tracking, Google Workspace integrations\n▸ **Looker / Google Data Studio** — Self-service analytics, stakeholder-aligned reports\n\nHe's delivered dashboards across finance, operations, and BI teams.`
  }
  if (/(automat|knime|apps script|workflow|zapier|n8n|script)/i.test(msg)) {
    return `Automation is a core part of Carl's work:\n\n▸ **Google Apps Script** — Web apps, Google Sheets/Docs/Forms automation, custom integrations\n▸ **KNIME** — No-code/low-code ETL pipelines and financial workflow automation\n▸ **SharePoint** — Ticket systems, QA/QC trackers, form-based automated workflows\n▸ **Power Automate / N8N** — Familiar with both for extended automation needs\n\nHis KNIME automation work drove an 80%+ efficiency gain in finance reporting.`
  }
  if (/(sql|python|snowflake|postgres|data engineer|etl)/i.test(msg)) {
    return `Carl's data engineering skills:\n\n**SQL:** Snowflake, PostgreSQL — data extraction, modeling, reporting queries\n**Python:** Data cleaning, transformation, scripting, automation support\n**KNIME:** Visual ETL pipelines, multi-source data integration, workflow automation\n**ETL:** End-to-end pipeline design from raw source to clean dashboard-ready data`
  }
  if (/(contact|email|reach|connect|linkedin|github)/i.test(msg)) {
    return `You can reach Carl at:\n\n📧 **Email:** carlitom262@gmail.com\n💼 **LinkedIn:** /in/carlitom\n\nOr use the **Contact** section on this page. He replies within 24 hours.`
  }
  if (/(hello|hi|hey|howdy|good morning|good afternoon)/i.test(msg)) {
    return `Hi there! 👋 I'm Carl's portfolio assistant.\n\nI can answer questions about:\n▸ Carl's **skills** and tech stack\n▸ His **experience** and work history\n▸ **Projects** and case studies\n▸ **Services** and availability\n▸ **How to hire** him\n\nWhat would you like to know?`
  }
  return `Great question! You can explore:\n\n▸ **Case Pipelines** section — full project breakdowns\n▸ **Skills Analytics** — tool proficiency charts\n▸ **Timeline** — full work history\n▸ **Contact** — reach Carl directly at carlitom262@gmail.com\n\nAnything specific about his data analytics or automation work I can help with?`
}

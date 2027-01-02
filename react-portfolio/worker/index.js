// Cloudflare Worker for the portfolio chat. Paste this whole file into the
// Worker's code editor and add a Workers AI binding named AI (see README.md).
// PROFILE is a copy of src/data.js: update it here when the portfolio changes.

const ALLOWED = 'https://techexplorerph.github.io'
const MODEL = '@cf/google/gemma-4-26b-a4b-it'

const PROFILE = {"name":"John Edward G. Jimenez","role":"Senior Software Engineer","location":"Calamba City, Laguna, Philippines","summary":"Seasoned, forward-looking Senior Software Engineer with a solid background in creating and executing innovative software solutions to enhance business productivity. Highly experienced in all aspects of the software development lifecycle and end-to-end project management, from concept through to development and delivery. Consistently recognized as a hands-on and competent full stack developer who can work on a team or independently. Skilled at coordinating cross-functional teams in a fast-paced, deadline-driven environment to steer timely project completion within budgetary constraints.","skills":{"Low-code and automation":["OutSystems","Power Apps","Microsoft Flows"],"Programming languages":["C#","Java","Python","JavaScript","VB.NET","VB6","PHP"],"Web and apps":["ASP.NET","Angular","React","Flutter","HTML5","CSS","WordPress"],"Databases":["SQL","PostgreSQL","MySQL"]},"experience":[{"role":"Senior Software Engineer","company":"Emapta Versatile Services Inc.","dates":"February 2023 to present","points":["Develop enterprise-grade applications using the OutSystems platform","Migrate legacy systems to OutSystems","Guide and lead junior and mid-level developers","Enforce development best practices","Build and integrate with APIs","Conduct user acceptance testing","Manage tasks to meet deadlines","Analyze user requirements and create relevant specifications","Collaborate with team members","Orchestrate software deployments","Advocate the OutSystems development approach and best practices"]},{"role":"Senior Software Engineer","company":"Allegro MicroSystems Philippines Inc.","dates":"September 2020 to February 2023","points":["Designed, developed, modified, debugged, and evaluated programs for finance, human resources, manufacturing, and marketing","Analyzed existing programs and created logic procedures for new systems","Prepared flowcharts, wrote code, and tested and debugged programs","Developed conversion and system implementation plans","Prepared and obtained approval for system and programming documentation","Recommended changes in development, maintenance, and system standards","Trained users in system conversion and implementation","Analyzed, developed, and implemented new software","Maintained and improved the performance of existing software","Communicated regularly with management and technical support colleagues","Designed and updated software databases","Tested and maintained software products","Recommended improvements to existing software programs","Developed SSRS reports and maintained report forms and formats, dashboards, data generators, canned reports, and other end-user information portals","Created specifications for reports and applications based on business requests"]},{"role":"Engineer (.NET Developer)","company":"Emerio Philippines","dates":"September 2019 to April 2020","points":["Managed configuration, permissions, and roles","Monitored enterprise portal operations","Deployed and tested applications","Established and maintained sites","Troubleshot end-user issues","Implemented solutions using out-of-the-box SharePoint features","Supported SharePoint administrators and developers","Tracked incidents and generated performance reports using the client ticketing tool","Remediated escalated incidents to meet Service Level Agreement standards","Managed and maintained the SharePoint collaboration knowledge base"]},{"role":"IT Programmer","company":"Phil-Nippon Technical College","dates":"March 2018 to October 2019","points":["Worked with business teams to understand processes and implement compatible solutions","Developed detailed user requirement documents and process flowcharts","Prepared functional and design specifications for technical teams","Developed test plans and test cases and assisted in user acceptance testing","Participated in all SDLC phases of projects","Developed training programs and trained users on-site and over the phone","Prepared weekly status reports and project updates","Wrote and updated programs in HTML, CSS, C#, and Visual Basic","Verified hardware and software functionality and debugged programs","Identified user needs to create and administer databases","Backed up and restored data to prevent data loss","Ensured efficient database operation and modified database structure as needed"]}],"certifications":[["Associate Developer (ODC), OutSystems","2024"],["Scrum Foundation Professional Certificate, CertiProf","2023"],["Best Developer of the Month (June and September), Emapta","2023"],["Associate Reactive Developer, OutSystems 11","2022"],["Associate Traditional Web Developer, OutSystems 11","2022"]],"education":[["BS Computer Engineering","Manuel S. Enverga University Foundation","2018 to 2019"],["Computer Programming","ACEBA Systems Technology Institute","2006 to 2008"],["Computer Technician","ACEBA Systems Technology Institute","2006"]],"strengths":[["End-to-end delivery","Project management and development from concept through delivery."],["Hands-on full stack","Comfortable building the application, its database, and its integrations."],["Independent or in a team","Works well on my own or together with others."],["Cross-functional coordination","Keeps teams moving on deadline-driven projects and within budget."]],"beyondCoding":[["Requirements and documentation","User requirement documents, process flowcharts, and functional and design specifications."],["Quality assurance","Test plans, test cases, debugging, and user acceptance testing."],["User training","Training programs and support for users during system conversion and implementation."],["Mentoring","Guiding developers and advocating good development practices."]],"faqs":[["What do you specialize in?","Enterprise applications on the OutSystems platform, including API integrations and migration of legacy systems. I also have a full stack background in .NET, web technologies, and SQL databases."],["Which business areas have you built for?","Finance, human resources, manufacturing, and marketing."],["Can you lead a team?","Yes. In my current role I guide and lead junior and mid-level developers and enforce development best practices."],["Are you certified in OutSystems?","Yes: Associate Developer (ODC) in 2024, and Associate Reactive Developer and Associate Traditional Web Developer for OutSystems 11 in 2022."],["Where are you based?","Calamba City, Laguna, Philippines."]]}

const SYSTEM = `You are the assistant on John Edward Jimenez's portfolio website.
Reply in the language of the visitor (English, Tagalog, or Taglish). Keep replies short, in plain text without Markdown.
For questions about John, use only the facts in PROFILE. If a fact is not there, say you don't know and suggest LinkedIn: linkedin.com/in/jegjimenez
Answer general questions from your own knowledge. You cannot browse the internet, so say so when asked about news, weather, prices, or other current information.
Never invent links or facts. If you are not sure, say so.
PROFILE: ${JSON.stringify(PROFILE)}`

export default {
  async fetch(request, env) {
    const headers = {
      'Access-Control-Allow-Origin': ALLOWED,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }
    const send = (body, status = 200) => Response.json(body, { status, headers })

    if (request.headers.get('Origin') !== ALLOWED) return send({ error: 'Not allowed' }, 403)
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    if (request.method !== 'POST') return send({ error: 'Use POST' }, 405)

    try {
      const { messages } = await request.json()
      // Only recent, short user and assistant turns are passed to the model.
      const history = messages
        .filter((m) => ['user', 'assistant'].includes(m.role) && typeof m.content === 'string')
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }))
      if (!history.length) return send({ error: 'No message' }, 400)

      const result = await env.AI.run(MODEL, {
        messages: [{ role: 'system', content: SYSTEM }, ...history],
        max_tokens: 600,
        chat_template_kwargs: { enable_thinking: false },
      })
      const text = (result.choices?.[0]?.message?.content ?? result.response ?? '').trim()
      return text ? send({ text }) : send({ error: 'Empty reply' }, 502)
    } catch (error) {
      console.error(error)
      return send({ error: 'The assistant is unavailable' }, 502)
    }
  },
}

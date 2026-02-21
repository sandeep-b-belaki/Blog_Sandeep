import { Metadata } from "next"
import { ReadingProgress } from "@/components/blog/reading-progress"
import { TableOfContents } from "@/components/blog/toc"
import { ThemeToggle } from "@/components/blog/theme-toggle"
import { Callout } from "@/components/blog/callout"
import { Heading } from "@/components/blog/heading"
import { BackToTop } from "@/components/blog/back-to-top"
import { Calendar, Clock, Twitter, Linkedin, Github } from "lucide-react"
import { NativeShare } from "@/components/blog/native-share"

export const metadata: Metadata = {
    title: "How I Structure Mobile QA Test Plans for Agile Teams | Sandeep B Belaki",
    description: "A walkthrough of the test planning process I follow at the start of each sprint — from risk assessment and coverage mapping to execution tracking in TestRail.",
    openGraph: {
        title: "How I Structure Mobile QA Test Plans for Agile Teams",
        description: "A practical guide to mobile QA test planning within agile sprint cycles.",
        type: "article",
        authors: ["Sandeep B Belaki"],
    }
}

const tocItems = [
    { id: "introduction", title: "Introduction", level: 2 },
    { id: "what-i-plan", title: "What I Plan at the Start of Every Sprint", level: 2 },
    { id: "risk-assessment", title: "1. Risk Assessment (My First Step)", level: 2 },
    { id: "coverage-mapping", title: "2. Coverage Mapping (What Gets Tested Where)", level: 2 },
    { id: "sprint-test-scope", title: "3. Defining the Sprint Test Scope", level: 2 },
    { id: "testrail-strategy", title: "4. Test Case Strategy in TestRail", level: 2 },
    { id: "execution-tracking", title: "5. Execution Tracking During the Sprint", level: 2 },
    { id: "bug-triage", title: "6. Bug Triage and Retest Planning", level: 2 },
    { id: "device-planning", title: "7. Device & Environment Planning (Often Missed)", level: 2 },
    { id: "sprint-checklist", title: "8. My Sprint QA Checklist (Practical Template)", level: 2 },
    { id: "metrics-tracking", title: "9. Metrics I Track to Improve Test Planning", level: 2 },
    { id: "realistic-walkthrough", title: "10. Example: A Realistic Sprint Walkthrough", level: 2 },
    { id: "common-mistakes", title: "11. Common Mistakes I Avoid", level: 2 },
    { id: "closing-thoughts", title: "Closing Thoughts", level: 2 },
]

export default function BlogPost() {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans print:bg-white print:text-black">
            <ReadingProgress />

            {/* Navbar Minimal */}
            <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md print:hidden">
                <div className="container flex h-14 items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-lg">
                        Sandeep B Belaki
                    </div>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                    </div>
                </div>
            </header>

            <main className="container py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-12 relative items-start">

                {/* Main Content Article */}
                <article className="max-w-3xl w-full mx-auto lg:mx-0">
                    {/* Hero Header */}
                    <header className="mb-10 lg:mb-14">
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4 font-medium uppercase tracking-wider print:hidden">
                            <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">Mobile QA</span>
                            <span className="bg-muted px-2.5 py-0.5 rounded-full">Agile Planning</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-balance">
                            How I Structure Mobile QA Test Plans for Agile Teams
                        </h1>

                        <p className="text-xl sm:text-2xl text-muted-foreground mb-8 text-balance font-medium">
                            A walkthrough of the test planning process I follow at the start of each sprint — from risk assessment and coverage mapping to execution tracking in TestRail.
                        </p>

                        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-y py-4 print:py-2 print:border-none">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold opacity-90 overflow-hidden">
                                </div>
                                <span className="font-semibold text-foreground">Sandeep B Belaki</span>
                            </div>
                            <div className="flex items-center gap-1.5" title="Date Published">
                                <Calendar className="w-4 h-4" />
                                <time dateTime={new Date().toISOString().split('T')[0]}>
                                    {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </time>
                            </div>
                            <div className="flex items-center gap-1.5" title="Estimated Read Time">
                                <Clock className="w-4 h-4" />
                                <span>8 min read</span>
                            </div>
                        </div>
                    </header>

                    <div className="space-y-8 text-lg text-muted-foreground leading-relaxed content-area pb-20">
                        {/* Content Body */}

                        <section id="introduction" className="scroll-m-24 space-y-4">
                            <p>
                                Mobile development moves fast, and as a QA engineer, it's easy to feel constantly behind if you aren't prepared before a sprint begins. Between OS fragmentation, network constraints, app state management, and the looming deadline of binary cutoffs, test planning can make or break a mobile release.
                            </p>
                            <p>
                                In this article, I want to pull back the curtain on my exact process for structuring Mobile QA test plans. This isn't theoretical—it's the exact, practical framework I use on a daily basis to keep bug leakage low and predictability high, specifically tailored for Agile teams running two-week sprints.
                            </p>
                        </section>

                        {/* Quote Block */}
                        <blockquote className="border-l-4 border-primary pl-6 py-2 italic font-medium text-foreground text-xl bg-muted/10 rounded-r-lg my-10">
                            "A test plan shouldn't be a generic 20-page document no one reads. It needs to be a living roadmap for the sprint that developers, PMs, and QA actively reference to understand risk."
                        </blockquote>

                        <Heading id="what-i-plan" level={2} className="text-3xl pt-8 pb-4 border-b text-foreground mt-12 mb-6">
                            What I Plan at the Start of Every Sprint
                        </Heading>
                        <p>
                            Sprint planning is where the magic happens. The moment PMs bring tickets into the sprint scope, my mind shifts into test architecture mode. I don't wait for code to be written; I start modeling the testing approach immediately.
                        </p>

                        <Heading id="risk-assessment" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            1. Risk Assessment (My First Step)
                        </Heading>
                        <p>
                            Not all features require equal testing. I use a heuristic-based risk assessment matrix to prioritize where the team will spend the most testing effort. Mobile testing differs significantly from web—you cannot quickly "hotfix" a bad mobile release easily once it's in the App Store or Play Store.
                        </p>

                        <div className="my-6 overflow-x-auto rounded-xl border shadow-sm">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-muted/50 font-semibold text-foreground uppercase tracking-wider text-xs">
                                    <tr>
                                        <th className="px-5 py-3 border-b border-r">Feature Area</th>
                                        <th className="px-5 py-3 border-b border-r">Impact</th>
                                        <th className="px-5 py-3 border-b border-r">Likelihood of Failure</th>
                                        <th className="px-5 py-3 border-b border-r">Platform Risk</th>
                                        <th className="px-5 py-3 border-b">Action Plan</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border text-muted-foreground bg-card">
                                    <tr className="hover:bg-muted/20 transition-colors">
                                        <td className="px-5 py-4 border-r font-medium text-foreground">Push Notifications</td>
                                        <td className="px-5 py-4 border-r"><span className="text-destructive font-semibold">High</span></td>
                                        <td className="px-5 py-4 border-r">Medium</td>
                                        <td className="px-5 py-4 border-r">iOS & Android diverged</td>
                                        <td className="px-5 py-4">Full regression, background/foreground state testing</td>
                                    </tr>
                                    <tr className="hover:bg-muted/20 bg-muted/5 transition-colors">
                                        <td className="px-5 py-4 border-r font-medium text-foreground">Profile Avatar Update</td>
                                        <td className="px-5 py-4 border-r"><span className="text-green-600 font-semibold">Low</span></td>
                                        <td className="px-5 py-4 border-r">Low</td>
                                        <td className="px-5 py-4 border-r">UI Only</td>
                                        <td className="px-5 py-4">Sanity checking, verify camera permissions</td>
                                    </tr>
                                    <tr className="hover:bg-muted/20 transition-colors">
                                        <td className="px-5 py-4 border-r font-medium text-foreground">Offline Sync Core</td>
                                        <td className="px-5 py-4 border-r"><span className="text-destructive font-semibold">Critical</span></td>
                                        <td className="px-5 py-4 border-r">High</td>
                                        <td className="px-5 py-4 border-r">Local DB (SQLite/Realm)</td>
                                        <td className="px-5 py-4">Deep matrix testing, throttling, interruption states</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <Heading id="coverage-mapping" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            2. Coverage Mapping (What Gets Tested Where)
                        </Heading>
                        <p>
                            Once risk is evaluated, I map out exactly *where* coverage will be executed. In mobile, this is non-linear. Some tests are purely functional UI tests, while others require network manipulation or SDK validation.
                        </p>

                        <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                            <li><strong className="text-foreground">Functional:</strong> Happy paths and obvious edge cases for the specific ticket.</li>
                            <li><strong className="text-foreground">State Transitions:</strong> App killed, backgrounded, orientation flipped, dark mode toggled.</li>
                            <li><strong className="text-foreground">Interruption:</strong> Incoming calls, push notifications, low battery prompts while using the feature.</li>
                            <li><strong className="text-foreground">Network:</strong> 3G simulating, airplane mode transitions, slow DNS.</li>
                        </ul>

                        <Callout type="pro-tip" title="Pro Tip: The Interruption Matrix">
                            Always document specific app states during operations like API requests or local database writes. The most severe mobile crashes I've caught occur not when a user clicks a button, but when a background process completes right as the OS kills the app view.
                        </Callout>

                        <Heading id="sprint-test-scope" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            3. Defining the Sprint Test Scope
                        </Heading>
                        <p>
                            I share a living document—often directly within the Jira Epic or a Confluence page linked at the top of the sprint board—that states explicitly what is IN scope and what is OUT of scope for my manual and automated testing cycles over the next two weeks.
                        </p>
                        <p>
                            Why? Because expectations management is crucial. If I am not testing a legacy module because it wasn't supposed to be impacted, I declare it "Out of Scope" so the PM knows immediately.
                        </p>

                        <Heading id="testrail-strategy" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            4. Test Case Strategy in TestRail
                        </Heading>
                        <p>
                            I structure TestRail carefully. I do not create gigantic, 30-step test cases. I enforce atomicity. A test case should validate one primary condition.
                        </p>

                        <div className="bg-card border rounded-lg p-5 shadow-sm space-y-3 font-medium text-sm my-6">
                            <div className="flex items-center gap-2 border-b pb-3 text-foreground">
                                <span className="bg-primary/20 text-primary px-2 py-0.5 rounded text-xs font-bold font-mono">TR-842</span>
                                <span className="font-semibold text-base">Verify Session Timeout Logouts</span>
                            </div>
                            <p className="text-muted-foreground"><span className="font-semibold text-foreground">Preconditions:</span> User is logged in with a valid token.</p>
                            <ol className="list-decimal pl-5 space-y-1 text-muted-foreground marker:text-muted-foreground/50">
                                <li>Send a background request simulating an expired JWT (401 response).</li>
                                <li>Bring the app back to the foreground.</li>
                            </ol>
                            <p className="text-muted-foreground"><span className="font-semibold text-foreground">Expected Result:</span> User is immediately redirected to the login screen and a local toast "Session expired" is shown.</p>
                        </div>

                        <p>
                            I organize TestRail runs per sprint: one folder for <strong className="text-foreground">New Feature Validation</strong> and one for <strong className="text-foreground">Sprint Regression</strong>. This gives visibility into exact pass/fail rates specific to the newly merged code before branching out to full sanity passes.
                        </p>

                        <Heading id="execution-tracking" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            5. Execution Tracking During the Sprint
                        </Heading>
                        <p>
                            Executions don't start on week two; they happen daily. When a PR is merged, I perform exploratory testing first, sometimes before my formal TestRail plan is even complete. Exploratory testing often catches the most bizarre edge-cases that formal scripting misses.
                        </p>
                        <p>
                            I update TestRail status dynamically. A daily message in the standup Slack channel looks like:
                            <br />
                            <code className="bg-muted px-2 py-1 rounded text-sm text-foreground my-2 inline-block shadow-sm">"QA update: Ticket #45 is deployed to dev environment. 5/8 TestRail cases passed. 2 blocked due to API issue, 1 failed (logged bug #48)."</code>
                        </p>

                        <Heading id="bug-triage" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            6. Bug Triage and Retest Planning
                        </Heading>
                        <p>
                            When bugs are found, triage must be ruthless. I categorize bugs by Severity (the technical impact) and Priority (the business urgency). I sit with the PM mid-sprint to determine which bugs *must block* the release, and which can be deferred to the backlog.
                        </p>

                        <Callout type="pitfall" title="Common Pitfall: The Retest Trap">
                            Never retest a ticket in isolation. If a developer fixes a bug in the navigation stack, they likely impacted routing elsewhere. My retest plan always includes sanity-checking neighboring components.
                        </Callout>

                        <Heading id="device-planning" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            7. Device & Environment Planning (Often Missed)
                        </Heading>
                        <p>
                            Testing a mobile app only on the latest iPhone simulator is a recipe for disaster. I build an active device matrix for every sprint based on our current analytic usage data.
                        </p>
                        <p className="pl-4 border-l-2 border-primary/40 my-4 text-foreground/80">
                            <strong className="text-foreground">Tier 1 (Mandatory execution):</strong> iPhone 13 (iOS 16), Samsung S21 (Android 13), Pixel 6 (Android 14)
                            <br />
                            <strong className="text-foreground">Tier 2 (Sanity checks):</strong> Low-end Motorola, an older iPhone with a home button, an iPad (for layout stretching).
                        </p>
                        <p>
                            We run device farms (like BrowserStack or real device labs) to ensure OS-level discrepancies are caught. Sometimes, a font renders perfectly on iOS but clips out of the button boundaries on a dense Android display.
                        </p>

                        <Heading id="sprint-checklist" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            8. My Sprint QA Checklist (Practical Template)
                        </Heading>
                        <p>Here is the stripped-down version of the checklist I mentally (or formally) check off every two weeks:</p>

                        <div className="bg-card border rounded-xl overflow-hidden shadow-sm my-6">
                            <div className="bg-muted/40 p-3 font-semibold text-foreground border-b text-sm">Sprint Start to Finish Verification</div>
                            <ul className="divide-y divide-border text-sm">
                                <li className="p-3 flex items-start gap-3"><input type="checkbox" readOnly checked className="mt-1 accent-primary" /> <span>Requirements reviewed & ambiguities solved with PMs.</span></li>
                                <li className="p-3 flex items-start gap-3"><input type="checkbox" readOnly checked className="mt-1 accent-primary" /> <span>Risk Matrix created and shared with devs.</span></li>
                                <li className="p-3 flex items-start gap-3"><input type="checkbox" readOnly checked className="mt-1 accent-primary" /> <span>TestRail plans drafted and peer-reviewed.</span></li>
                                <li className="p-3 flex items-start gap-3"><input type="checkbox" readOnly checked className="mt-1 accent-primary" /> <span>Device coverage explicitly stated for the sprint.</span></li>
                                <li className="p-3 flex items-start gap-3"><input type="checkbox" readOnly checked className="mt-1 accent-primary" /> <span>Exploratory charters defined for major features.</span></li>
                                <li className="p-3 flex items-start gap-3"><input type="checkbox" readOnly checked className="mt-1 accent-primary" /> <span>Target environments (QA, Staging) data seeded and ready.</span></li>
                                <li className="p-3 flex items-start gap-3"><input type="checkbox" readOnly checked className="mt-1 accent-primary" /> <span>Nightly automation suites monitored & maintained.</span></li>
                                <li className="p-3 flex items-start gap-3"><input type="checkbox" readOnly checked className="mt-1 accent-primary" /> <span>Pre-release sanity passes assigned.</span></li>
                            </ul>
                        </div>

                        <Heading id="metrics-tracking" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            9. Metrics I Track to Improve Test Planning
                        </Heading>
                        <p>
                            I do not track "number of bugs logged"—that encourages logging useless bugs. I track:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                            <li><strong className="text-foreground">Defect Escape Rate:</strong> Bugs found in Production vs QA. If this goes up, my test planning failed.</li>
                            <li><strong className="text-foreground">Requirement Churn:</strong> How often tickets change mid-sprint, causing test case rewrites.</li>
                            <li><strong className="text-foreground">Time to Triage:</strong> How fast bugs get categorized and assigned.</li>
                        </ul>

                        <Heading id="realistic-walkthrough" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            10. Example: A Realistic Sprint Walkthrough
                        </Heading>
                        <p>
                            Imagine a sprint to implement "Biometric Login".
                            <br />
                            <strong>Day 1-2:</strong> I review designs. I immediately ask: "What happens if a user fails FaceID 5 times? Does it fall back to PIN?" (The PM forgot this flow). I write tests in TestRail.
                            <br />
                            <strong>Day 5:</strong> Dev gives a build. I test happy paths immediately. I find that Android fingerprint fallback crashes the app. Bug logged, priority High.
                            <br />
                            <strong>Day 8:</strong> Biometrics is stable. I start OS interruptions: locking the screen while the FaceID modal is visible. I find a memory leak.
                            <br />
                            <strong>Day 10 (Release Day):</strong> Full regression suite runs. Biometrics is signed off because my planning targeted the highest risks accurately without wasting time automating unstable UI.
                        </p>

                        <Heading id="common-mistakes" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            11. Common Mistakes I Avoid
                        </Heading>
                        <ul className="list-disc pl-6 space-y-4 marker:text-destructive text-base">
                            <li><strong>Waiting for code to test:</strong> QA begins in the design phase. If you wait for a build, you are already acting as a bottleneck.</li>
                            <li><strong>Assuming simulators are enough:</strong> Simulators do not render WebGL accurately, they don't simulate real-world thermal throttling, and they fake camera feeds.</li>
                            <li><strong>Ignoring permissions logic:</strong> iOS and Android handle permission popups very differently (e.g., precise vs approximate location). These differences break poorly planned features constantly.</li>
                        </ul>

                        <Heading id="closing-thoughts" level={2} className="text-2xl pt-6 text-foreground mt-8 mb-4">
                            Closing Thoughts
                        </Heading>
                        <p>
                            A robust test plan is your armor against the chaos of an Agile sprint. It forces communication, establishes boundaries, and ultimately ensures that when the app binary is signed and shipped to the App Store, you can actually sleep peacefully that night.
                        </p>
                        <p>
                            Remember to prioritize predictability and risk management over trying to run every possible test case manually. Automation supports the regression, your manual planning uncovers the real architectural flaws. Happy testing!
                        </p>

                        {/* End of article content */}
                        <hr className="my-10" />

                        <div className="bg-primary/5 rounded-2xl p-8 border border-primary/20 flex flex-col items-center text-center">
                            <h3 className="text-xl font-bold text-foreground mb-2">Want to elevate your QA process?</h3>
                            <p className="mb-6 text-muted-foreground max-w-md">Download my blank boilerplate Test Plan template to use in your next sprint.</p>

                            <div className="flex gap-4">
                                <a
                                    href="/Mobile_QA_Test_Plan_Template.md"
                                    download="Mobile_QA_Test_Plan_Template.md"
                                    className="bg-primary text-primary-foreground hover:bg-primary/90 px-5 py-2.5 rounded-md font-semibold transition-colors flex items-center justify-center"
                                >
                                    Download Template
                                </a>
                            </div>
                        </div>

                    </div>
                </article>

                {/* Sidebar TOC - Sticky */}
                <aside className="hidden lg:block sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto w-[250px] print:hidden space-y-8">

                    <div className="p-6 rounded-xl border bg-card/50 shadow-sm">
                        <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider text-muted-foreground">In this article</h3>
                        <TableOfContents items={tocItems} />
                    </div>

                    <div className="p-6 rounded-xl bg-card border shadow-sm">
                        <h3 className="font-semibold text-sm mb-3 text-muted-foreground uppercase tracking-wider">Share Article</h3>
                        <div className="flex gap-3">
                            <a
                                href="https://twitter.com/intent/tweet?text=How%20I%20Structure%20Mobile%20QA%20Test%20Plans%20for%20Agile%20Teams&url=https://yoursite.com/blog/mobile-qa-test-plans"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Share on Twitter"
                                className="p-2 bg-muted rounded-full hover:bg-primary hover:text-primary-foreground text-foreground transition-colors"
                            >
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a
                                href="https://www.linkedin.com/sharing/share-offsite/?url=https://yoursite.com/blog/mobile-qa-test-plans"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Share on LinkedIn"
                                className="p-2 bg-muted rounded-full hover:bg-primary hover:text-primary-foreground text-foreground transition-colors"
                            >
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <NativeShare />
                        </div>
                    </div>
                </aside>

            </main>

            <BackToTop />

            {/* Footer Minimal */}
            <footer className="w-full border-t bg-muted/20 py-10 mt-10 print:hidden text-center">
                <div className="container flex flex-col items-center gap-4">
                    <p className="text-sm text-muted-foreground font-medium">
                        &copy; {new Date().getFullYear()} Sandeep B Belaki. All rights reserved.
                    </p>
                    <div className="flex gap-4 text-muted-foreground">
                        <a href="https://github.com/sandeep-b-belaki" target="_blank" rel="noopener noreferrer" aria-label="Github Profile">
                            <Github className="w-5 h-5 hover:text-foreground cursor-pointer transition-colors" />
                        </a>
                        <a href="https://www.linkedin.com/in/sandeep-belaki-490219187/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
                            <Linkedin className="w-5 h-5 hover:text-foreground cursor-pointer transition-colors" />
                        </a>
                        <a href="https://x.com/belakisandy" target="_blank" rel="noopener noreferrer" aria-label="Twitter Profile">
                            <Twitter className="w-5 h-5 hover:text-foreground cursor-pointer transition-colors" />
                        </a>
                    </div>
                </div>
            </footer>

        </div>
    )
}

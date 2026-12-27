import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const slugs=["varyn","credit-risk","risk-monitoring","market-dashboard","banking-logging","java-data-analyzer","probability-simulation"];
const moduleNames=["Risk heat map","Risk & control assessment","Key risk indicators","Monte Carlo loss model","Loss event database","Scenario analysis","Controls & internal audit"];
test("homepage, current education, experience, resume, assets and contact form preserved",async({page,request})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/");await expect(page.getByRole("heading",{name:"Abubakr Jallow",exact:true})).toBeVisible(); await expect(page.getByRole("heading",{name:"Education",exact:true})).toBeVisible();await expect(page.getByText("3.78",{exact:true}).first()).toBeVisible();
 await expect(page.getByRole("heading",{name:/CVS Health - Incoming/})).toBeVisible();await expect(page.getByRole("heading",{name:/M&T Bank/})).toBeVisible();
 await expect(page.getByRole("button",{name:"Send Message"})).toBeVisible();
 const pdf=await request.get("/resume.pdf");expect(pdf.ok()).toBeTruthy();expect((await pdf.body()).subarray(0,4).toString()).toBe("%PDF");
 const missing=await page.locator("img").evaluateAll(images=>images.filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src));expect(missing).toEqual([]);expect(errors).toEqual([]);
});
test("project catalog filters and all seven case study routes",async({page})=>{
 await page.goto("/projects");await expect(page.getByRole("heading",{name:"Project portfolio"})).toBeVisible();
 await page.getByRole("button",{name:"Java",exact:true}).click();await expect(page.getByRole("heading",{name:"Banking Logging System"})).toBeVisible();await expect(page.getByRole("heading",{name:"Varyn AI",exact:true})).toHaveCount(0);
 await page.getByRole("button",{name:"All",exact:true}).click();await page.getByRole("searchbox",{name:"Search projects"}).fill("credit");await expect(page.getByRole("heading",{name:"Credit Risk Mini-Model"})).toBeVisible();await expect(page.getByRole("heading",{name:"Varyn AI",exact:true})).toHaveCount(0);
 for(const slug of slugs){const response=await page.goto("/projects/"+slug);expect(response.status()).toBe(200);await expect(page.getByRole("heading",{name:"Explore the workflow"})).toBeVisible();}
});
test("Risk Lab modules support interaction, reset and CSV download",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("/risk-lab");
 await page.getByRole("button",{name:/Likelihood 5, impact 5/}).click();await expect(page.getByText("25/25",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Reset defaults"}).click();await expect(page.getByText("16/25",{exact:true})).toBeVisible();
 await page.getByRole("button",{name:moduleNames[1],exact:true}).click();await page.getByLabel("Proposed risk treatment").selectOption("Transfer");await expect(page.getByText(/Evaluate contractual/)).toBeVisible();
 await page.getByRole("button",{name:moduleNames[2],exact:true}).click();await page.getByLabel("Indicator",{exact:true}).selectOption("7");await expect(page.getByText(/lower values are worse/)).toBeVisible();
 await page.getByRole("button",{name:moduleNames[3],exact:true}).click();await page.getByLabel("Expected events / year").fill("0");await page.getByRole("button",{name:"Run simulation"}).click();await expect(page.getByText("Displayed results: 5,000 trials, 0 events/year, seed 42.",{exact:true})).toBeVisible({timeout:10000});await expect(page.getByText("$0",{exact:true}).first()).toBeVisible();await page.getByRole("button",{name:"Save run as baseline"}).click();
 await page.getByRole("button",{name:moduleNames[4],exact:true}).click();await page.getByLabel("Risk category").selectOption("Third-party risk");await expect(page.getByText("8 of 36 events")).toBeVisible();const download=page.waitForEvent("download");await page.getByRole("button",{name:"Export CSV"}).click();expect((await download).suggestedFilename()).toBe("synthetic-loss-events.csv");
 await page.getByRole("button",{name:moduleNames[5],exact:true}).click();await page.getByLabel("Scenario",{exact:true}).selectOption("2");await expect(page.getByText("Baseline estimated cost")).toBeVisible();
 await page.getByRole("button",{name:moduleNames[6],exact:true}).click();await page.getByLabel("Design assessment").selectOption("Inadequate");await expect(page.getByText("Deficient",{exact:true})).toBeVisible();expect(errors).toEqual([]);
});
test("project demonstration controls",async({page})=>{
 await page.goto("/projects/credit-risk");await page.getByLabel("Term (months)").selectOption("60");await expect(page.getByText("Synthetic default probability",{exact:true})).toBeVisible();
 await page.goto("/projects/risk-monitoring");await page.getByLabel("Monitoring period (simulation days)").selectOption("90");await expect(page.getByText("Daily sample volatility",{exact:true})).toBeVisible();
 await page.goto("/projects/market-dashboard");await page.getByLabel("Metric",{exact:true}).selectOption("Drawdown");await expect(page.locator("figcaption").filter({hasText:/^Drawdown$/})).toBeVisible();
 await page.goto("/projects/banking-logging");await page.getByLabel("Status",{exact:true}).selectOption("Exception");await page.getByRole("button",{name:"TX-102"}).click();await expect(page.getByText(/Reference mismatch/)).toBeVisible();
 await page.goto("/projects/java-data-analyzer");await page.getByLabel("Fictional values (comma or space separated)").fill("invalid");await expect(page.getByText(/Enter between 1 and 1,000/)).toBeVisible();
 await page.goto("/projects/probability-simulation");await page.getByLabel("Hands simulated").fill("100");await expect(page.getByText("Observed probability",{exact:true})).toBeVisible();
 await page.goto("/projects/varyn");await page.getByRole("button",{name:/Exportable memo/}).click();await expect(page.getByText(/SYNTHETIC PORTFOLIO EXAMPLE/)).toBeVisible();const downloaded=page.waitForEvent("download");await page.getByRole("button",{name:"Download illustrative memo"}).click();expect((await downloaded).suggestedFilename()).toBe("synthetic-risk-memo.txt");
});
test("mobile navigation and layout across desktop, tablet and phone",async({page})=>{
 for(const route of ["/","/projects",...slugs.map(slug=>"/projects/"+slug),"/risk-lab"]){await page.goto(route);for(const width of [1440,768,390,320]){await page.setViewportSize({width,height:850});await expect(page.locator("h1")).toBeVisible();const geometry=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));expect(geometry.scroll,route+" width "+width).toBeLessThanOrEqual(geometry.client+1);}}
 await page.setViewportSize({width:390,height:844});await page.goto("/");await page.getByRole("button",{name:"Open navigation menu"}).click();await page.getByRole("link",{name:"Risk Lab",exact:true}).first().click();await expect(page).toHaveURL(/\/risk-lab$/);await expect(page.getByRole("heading",{name:"Risk Lab",exact:true})).toBeVisible();
});
test("automated axe accessibility checks on representative pages",async({page})=>{
 for(const path of ["/","/projects",...slugs.map(slug=>"/projects/"+slug),"/risk-lab"]){
  await page.goto(path);const check=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
  expect(check.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})),path).toEqual([]);
 }
});

test("all Risk Lab modules at 320px and accessibility checks",async({page})=>{
 await page.setViewportSize({width:320,height:850});await page.goto("/risk-lab");
 for(const title of moduleNames){
  await page.getByRole("button",{name:title,exact:true}).click();
  const geometry=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  expect(geometry.scroll,title+" mobile width").toBeLessThanOrEqual(geometry.client+1);
  const check=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
  expect(check.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),title).toEqual([]);
 }
});
test("unpublished insights and invalid project slugs remain unavailable",async({request})=>{
 for(const path of ["/insights","/insights/not-approved","/projects/unknown"])expect((await request.get(path)).status()).toBe(404);
 const sitemap=await (await request.get("/sitemap.xml")).text();expect(sitemap.includes("/insights")).toBeFalsy();
});

test("experience comparisons preserve time units and verified reductions", async ({page}) => {
  await page.goto("/");
  const figures = page.locator("#experience figure");
  await expect(figures).toHaveCount(3);
  await expect(figures.nth(0)).toContainText("39 Power Queries across 37 tabs");
  await expect(figures.nth(0)).not.toContainText("%");
  await expect(figures.nth(1)).toContainText("83.3%");
  await expect(figures.nth(2)).toContainText("33.3%");
  await expect(figures.locator("dd")).toHaveText(["3 days", "Under 1 hour", "12 days", "2 days", "6 days", "4 days"]);
});

test("Varyn architecture supports keyboard selection without shifting the next section", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  const controls = page.getByRole("group", {name:"Architecture layers"}).getByRole("button");
  const names = ["Presentation", "Communication", "Intelligence", "Data integration", "Risk intelligence", "Reporting", "Security & resilience"];
  const detail = page.locator("#layer-detail");
  for (const width of [1440, 768, 320]) {
    await page.setViewportSize({width, height:850});
    await page.goto("/projects/varyn");
    await expect(controls).toHaveCount(names.length);
    const top = () => page.locator("#demonstration").evaluate(el => el.offsetTop);
    const initial = await top();
    await controls.first().focus();
    for (let i=0; i<names.length; i++) {
      if (i) await page.keyboard.press("Tab");
      await expect(controls.nth(i)).toBeFocused();
      await page.keyboard.press(i % 2 ? "Space" : "Enter");
      await expect(controls.nth(i)).toHaveAttribute("aria-pressed","true");
      await expect(controls.nth(i)).toHaveAccessibleName(names[i]);
      await expect(detail.locator("p:visible").first()).toHaveText(names[i]);
      expect(await top()).toBe(initial);
    }
    await expect(detail.locator("div:visible").first()).toContainText("Rate limits");
  }
});

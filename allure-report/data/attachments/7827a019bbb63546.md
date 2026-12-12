# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DealsPageTest.spec.js >> @e2e @Regression @deals Validate user is on Deals Page
- Location: tests\DealsPageTest.spec.js:5:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "/dals"
Received string:    "https://ui.freecrm.com/deals"
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation "Main navigation" [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - img "FreeCRM" [ref=e7]
        - generic [ref=e8]: FreeCRM
      - button "Collapse navigation" [ref=e9] [cursor=pointer]
    - list [ref=e14]:
      - listitem [ref=e15]:
        - link "Home" [ref=e16] [cursor=pointer]:
          - /url: /
      - listitem [ref=e22]:
        - link "Contacts" [ref=e23] [cursor=pointer]:
          - /url: /contacts
      - listitem [ref=e31]:
        - link "Companies" [ref=e32] [cursor=pointer]:
          - /url: /companies
      - listitem [ref=e43]:
        - link "Calendar" [ref=e44] [cursor=pointer]:
          - /url: /calendar
      - listitem [ref=e58]:
        - link "Deals" [active] [ref=e59] [cursor=pointer]:
          - /url: /deals
      - listitem [ref=e65]:
        - link "Tasks" [ref=e66] [cursor=pointer]:
          - /url: /tasks
      - listitem [ref=e72]:
        - link "Cases" [ref=e73] [cursor=pointer]:
          - /url: /cases
      - listitem [ref=e79]:
        - link "Calls" [ref=e80] [cursor=pointer]:
          - /url: /calls
      - listitem [ref=e85]:
        - link "Email" [ref=e86] [cursor=pointer]:
          - /url: /email
      - listitem [ref=e92]:
        - link "Documents" [ref=e93] [cursor=pointer]:
          - /url: /documents
      - listitem [ref=e98]:
        - link "Campaigns" [ref=e99] [cursor=pointer]:
          - /url: /campaigns
      - listitem [ref=e105]:
        - link "Forms" [ref=e106] [cursor=pointer]:
          - /url: /forms
      - listitem [ref=e115]:
        - link "Reports" [ref=e116] [cursor=pointer]:
          - /url: /reports
      - listitem [ref=e123]:
        - link "Products" [ref=e124] [cursor=pointer]:
          - /url: /products
      - listitem [ref=e132]:
        - link "Invoices" [ref=e133] [cursor=pointer]:
          - /url: /invoices
    - link "Settings" [ref=e141] [cursor=pointer]:
      - /url: /settings
  - generic [ref=e147]:
    - banner [ref=e148]:
      - generic "Soft Tech enterprises" [ref=e149]:
        - strong [ref=e150]: Soft Tech enterprises
      - generic [ref=e151]:
        - 'button "Balance: $0.00" [ref=e152] [cursor=pointer]':
          - generic [ref=e153]: "Balance:"
          - generic [ref=e154]: $0.00
        - link "Free account" [ref=e155] [cursor=pointer]:
          - /url: /settings/billing/plan
        - search [ref=e163]:
          - searchbox "Search" [ref=e164]
        - button "Pinned Records" [ref=e166] [cursor=pointer]
        - button "Last accessed" [ref=e171] [cursor=pointer]
        - button "Rubbish Bin" [ref=e176] [cursor=pointer]
        - button "Support" [ref=e183] [cursor=pointer]
        - button "User menu" [ref=e187] [cursor=pointer]:
          - generic [ref=e188]: PP
    - generic [ref=e191]:
      - generic [ref=e192]:
        - generic [ref=e193]:
          - heading "Deals" [level=2] [ref=e194]
          - generic [ref=e195]: 0 records
        - generic [ref=e196]:
          - button [ref=e197] [cursor=pointer]
          - button "Refresh" [ref=e209] [cursor=pointer]
          - button "Export" [ref=e215] [cursor=pointer]
          - button [ref=e221] [cursor=pointer]
          - button [ref=e227] [cursor=pointer]
          - combobox "View" [disabled] [ref=e234]:
            - option "Default view" [selected]
          - button [ref=e235] [cursor=pointer]
      - generic [ref=e242]:
        - table [ref=e243]:
          - rowgroup [ref=e244]:
            - row [ref=e245]:
              - columnheader [ref=e246]:
                - checkbox "Select All" [ref=e247] [cursor=pointer]
              - columnheader "Name" [ref=e248]
              - columnheader [ref=e254]
          - rowgroup [ref=e255]:
            - row [ref=e256]:
              - cell [ref=e257]
              - cell [ref=e258]
              - cell [ref=e260]
            - row [ref=e261]:
              - cell [ref=e262]
              - cell [ref=e263]
              - cell [ref=e265]
            - row [ref=e266]:
              - cell [ref=e267]
              - cell [ref=e268]
              - cell [ref=e270]
            - row [ref=e271]:
              - cell [ref=e272]
              - cell [ref=e273]
              - cell [ref=e275]
            - row [ref=e276]:
              - cell [ref=e277]
              - cell [ref=e278]
              - cell [ref=e280]
            - row [ref=e281]:
              - cell [ref=e282]
              - cell [ref=e283]
              - cell [ref=e285]
            - row [ref=e286]:
              - cell [ref=e287]
              - cell [ref=e288]
              - cell [ref=e290]
            - row [ref=e291]:
              - cell [ref=e292]
              - cell [ref=e293]
              - cell [ref=e295]
        - status "Loading…" [ref=e297]
      - generic [ref=e299]:
        - generic [ref=e300]: No records found
        - generic [ref=e301]:
          - button "Previous" [disabled] [ref=e302]
          - button "1" [ref=e305] [cursor=pointer]
          - button "Next" [disabled] [ref=e306]
```

# Test source

```ts
  1  | import { de } from '@faker-js/faker';
  2  | import {test, expect} from '../fixture/GlobalFixture.js';
  3  | import ExcelReader from '../utils/ExcelReader.js';
  4  | 
  5  | test("@e2e @Regression @deals Validate user is on Deals Page", async ({page, dealsPage}) => {
  6  | 
  7  |     await page.goto("/");
  8  | 
  9  |     await dealsPage.clickOnDealsLink();
> 10 |     await expect(page.url()).toContain("/dals");
     |                              ^ Error: expect(received).toContain(expected) // indexOf
  11 | 
  12 | });
  13 | 
  14 | test("@e2e @Regression @deals Create new Deals", async ({page, dealsPage})=>{
  15 |     
  16 |     await page.goto("/");
  17 | 
  18 |     await dealsPage.clickOnDealsLink();
  19 | 
  20 |     await dealsPage.clickOnCreateButton();
  21 | 
  22 |     const jsonTestData = ExcelReader.readExcel("TestData", "DealsTestData");
  23 | 
  24 |     await dealsPage.enterTitle(jsonTestData[0].title);
  25 | 
  26 |     await dealsPage.enterDescription(jsonTestData[0].description);
  27 | 
  28 |     await dealsPage.selectStageDropdownValue(jsonTestData[0].stage);
  29 | 
  30 |     await dealsPage.enterNext(jsonTestData[0].next);
  31 | 
  32 |     await dealsPage.clickOnSaveButton();
  33 | 
  34 | });
  35 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CompaniesPageTest.spec.js >> @e2e @Regression @company Validate user is on Companies Page
- Location: tests\CompaniesPageTest.spec.js:9:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByText('Companies') resolved to 3 elements:
    1) <span class="_navLabel_3as89_123">Companies</span> aka getByRole('link', { name: 'Companies', exact: true })
    2) <div class="_statLabel_43s4h_83">Companies</div> aka getByRole('link', { name: '– Companies' })
    3) <span class="_title_1sb0s_47">Recent companies</span> aka getByText('Recent companies')

Call log:
  - waiting for getByText('Companies')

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
    - list [ref=e13]:
      - listitem [ref=e14]:
        - link "Home" [ref=e15] [cursor=pointer]:
          - /url: /
      - listitem [ref=e21]:
        - link "Contacts" [ref=e22] [cursor=pointer]:
          - /url: /contacts
      - listitem [ref=e30]:
        - link "Companies" [ref=e31] [cursor=pointer]:
          - /url: /companies
      - listitem [ref=e38]:
        - link "Calendar" [ref=e39] [cursor=pointer]:
          - /url: /calendar
      - listitem [ref=e44]:
        - link "Deals" [ref=e45] [cursor=pointer]:
          - /url: /deals
      - listitem [ref=e51]:
        - link "Tasks" [ref=e52] [cursor=pointer]:
          - /url: /tasks
      - listitem [ref=e58]:
        - link "Cases" [ref=e59] [cursor=pointer]:
          - /url: /cases
      - listitem [ref=e65]:
        - link "Calls" [ref=e66] [cursor=pointer]:
          - /url: /calls
      - listitem [ref=e71]:
        - link "Email" [ref=e72] [cursor=pointer]:
          - /url: /email
      - listitem [ref=e78]:
        - link "Documents" [ref=e79] [cursor=pointer]:
          - /url: /documents
      - listitem [ref=e84]:
        - link "Campaigns" [ref=e85] [cursor=pointer]:
          - /url: /campaigns
      - listitem [ref=e91]:
        - link "Forms" [ref=e92] [cursor=pointer]:
          - /url: /forms
      - listitem [ref=e98]:
        - link "Reports" [ref=e99] [cursor=pointer]:
          - /url: /reports
      - listitem [ref=e103]:
        - link "Products" [ref=e104] [cursor=pointer]:
          - /url: /products
      - listitem [ref=e111]:
        - link "Invoices" [ref=e112] [cursor=pointer]:
          - /url: /invoices
    - link "Settings" [ref=e119] [cursor=pointer]:
      - /url: /settings
  - generic [ref=e125]:
    - banner [ref=e126]:
      - generic "Soft Tech enterprises" [ref=e127]:
        - strong [ref=e128]: Soft Tech enterprises
      - generic [ref=e129]:
        - 'button "Balance: $0.00" [ref=e130] [cursor=pointer]':
          - generic [ref=e131]: "Balance:"
          - generic [ref=e132]: $0.00
        - link "Free account" [ref=e133] [cursor=pointer]:
          - /url: /settings/billing/plan
        - search [ref=e137]:
          - searchbox "Search" [ref=e138]
        - button "Pinned Records" [ref=e140] [cursor=pointer]
        - button "Last accessed" [ref=e144] [cursor=pointer]
        - button "Rubbish Bin" [ref=e149] [cursor=pointer]
        - button "Support" [ref=e153] [cursor=pointer]
        - button "User menu" [ref=e157] [cursor=pointer]:
          - generic [ref=e158]: PP
    - generic [ref=e160]:
      - generic [ref=e161]:
        - heading "Good evening, Praful" [level=1] [ref=e162]
        - paragraph [ref=e163]: Friday 4 September
      - generic [ref=e164]:
        - generic [ref=e165]:
          - link "– Contacts" [ref=e166] [cursor=pointer]:
            - /url: /contacts
            - generic [ref=e175]: –
            - generic [ref=e176]: Contacts
          - link "– Companies" [ref=e177] [cursor=pointer]:
            - /url: /companies
            - generic [ref=e185]: –
            - generic [ref=e186]: Companies
          - link "– Deals" [ref=e187] [cursor=pointer]:
            - /url: /deals
            - generic [ref=e194]: –
            - generic [ref=e195]: Deals
          - link "– Tasks" [ref=e196] [cursor=pointer]:
            - /url: /tasks
            - generic [ref=e203]: –
            - generic [ref=e204]: Tasks
          - link "– Cases" [ref=e205] [cursor=pointer]:
            - /url: /cases
            - generic [ref=e212]: –
            - generic [ref=e213]: Cases
        - generic [ref=e214]:
          - generic [ref=e215]:
            - generic [ref=e218]:
              - button "Drag to reorder" [ref=e219]
              - generic [ref=e227]: System messages
              - button "Reload card" [ref=e228] [cursor=pointer]
              - button "Remove card" [ref=e234] [cursor=pointer]
            - generic [ref=e245]:
              - generic [ref=e246]:
                - button "Drag to reorder" [ref=e247]
                - generic [ref=e255]: Activity stream
                - button "Reload card" [ref=e256] [cursor=pointer]
                - button "Remove card" [ref=e262] [cursor=pointer]
              - generic [ref=e268]:
                - generic [ref=e269]: Contacts
                - button "Change model type" [ref=e270] [cursor=pointer]
            - generic [ref=e281]:
              - generic [ref=e282]:
                - button "Drag to reorder" [ref=e283]
                - generic [ref=e291]: Call queue
                - button "Reload card" [ref=e292] [cursor=pointer]
                - button "Remove card" [ref=e298] [cursor=pointer]
              - generic [ref=e303]:
                - link "Open calls" [ref=e305] [cursor=pointer]:
                  - /url: /calls
                - paragraph [ref=e307]: Call queue is empty.
            - generic [ref=e309]:
              - generic [ref=e310]:
                - button "Drag to reorder" [ref=e311]
                - generic [ref=e319]: Deal pipeline
                - button "Reload card" [ref=e320] [cursor=pointer]
                - button "Remove card" [ref=e326] [cursor=pointer]
              - generic [ref=e332]:
                - generic [ref=e333]: Deals by stage
                - link "View all" [ref=e334] [cursor=pointer]:
                  - /url: /deals
            - generic [ref=e341]:
              - generic [ref=e342]:
                - button "Drag to reorder" [ref=e343]
                - generic [ref=e351]: SMS messages
                - button "Reload card" [ref=e352] [cursor=pointer]
                - button "Remove card" [ref=e358] [cursor=pointer]
              - link "Open messages" [ref=e365] [cursor=pointer]:
                - /url: /messages
            - generic [ref=e372]:
              - generic [ref=e373]:
                - button "Drag to reorder" [ref=e374]
                - generic [ref=e382]: WhatsApp messages
                - button "Reload card" [ref=e383] [cursor=pointer]
                - button "Remove card" [ref=e389] [cursor=pointer]
              - link "Open messages" [ref=e396] [cursor=pointer]:
                - /url: /messages
            - generic [ref=e403]:
              - generic [ref=e404]:
                - button "Drag to reorder" [ref=e405]
                - generic [ref=e413]: Upcoming calls
                - button "Reload card" [ref=e414] [cursor=pointer]
                - button "Remove card" [ref=e420] [cursor=pointer]
              - generic [ref=e425]:
                - link "View all" [ref=e427] [cursor=pointer]:
                  - /url: /calls
                - paragraph [ref=e429]: No upcoming calls scheduled.
            - generic [ref=e431]:
              - generic [ref=e432]:
                - button "Drag to reorder" [ref=e433]
                - generic [ref=e441]: Open tasks
                - button "Reload card" [ref=e442] [cursor=pointer]
                - button "Remove card" [ref=e448] [cursor=pointer]
              - link "View all" [ref=e455] [cursor=pointer]:
                - /url: /tasks
            - generic [ref=e463]:
              - generic [ref=e464]:
                - button "Drag to reorder" [ref=e465]
                - generic [ref=e473]: Today's schedule
                - button "Reload card" [ref=e474] [cursor=pointer]
                - button "Remove card" [ref=e480] [cursor=pointer]
              - generic [ref=e486]:
                - generic [ref=e487]: Friday 4 September
                - link "Open calendar" [ref=e490] [cursor=pointer]:
                  - /url: /calendar
            - generic [ref=e497]:
              - generic [ref=e498]:
                - button "Drag to reorder" [ref=e499]
                - generic [ref=e507]: Recent contacts
                - button "Reload card" [ref=e508] [cursor=pointer]
                - button "Remove card" [ref=e514] [cursor=pointer]
              - link "View all" [ref=e521] [cursor=pointer]:
                - /url: /contacts
            - generic [ref=e529]:
              - generic [ref=e530]:
                - button "Drag to reorder" [ref=e531]
                - generic [ref=e539]: Recent deals
                - button "Reload card" [ref=e540] [cursor=pointer]
                - button "Remove card" [ref=e546] [cursor=pointer]
              - link "View all" [ref=e553] [cursor=pointer]:
                - /url: /deals
            - generic [ref=e561]:
              - generic [ref=e562]:
                - button "Drag to reorder" [ref=e563]
                - generic [ref=e571]: Recent companies
                - button "Reload card" [ref=e572] [cursor=pointer]
                - button "Remove card" [ref=e578] [cursor=pointer]
              - link "View all" [ref=e585] [cursor=pointer]:
                - /url: /companies
            - generic [ref=e593]:
              - generic [ref=e594]:
                - button "Drag to reorder" [ref=e595]
                - generic [ref=e603]: Form submissions
                - button "Reload card" [ref=e604] [cursor=pointer]
                - button "Remove card" [ref=e610] [cursor=pointer]
              - link "View all" [ref=e617] [cursor=pointer]:
                - /url: /forms
            - generic [ref=e625]:
              - generic [ref=e626]:
                - button "Drag to reorder" [ref=e627]
                - generic [ref=e635]: Deal summary
                - button "Reload card" [ref=e636] [cursor=pointer]
                - button "Remove card" [ref=e642] [cursor=pointer]
              - link "View deals" [ref=e649] [cursor=pointer]:
                - /url: /deals
            - generic [ref=e656]:
              - generic [ref=e657]:
                - button "Drag to reorder" [ref=e658]
                - generic [ref=e666]: Sales targets
                - button "Reload card" [ref=e667] [cursor=pointer]
                - button "Remove card" [ref=e673] [cursor=pointer]
              - link "View all" [ref=e680] [cursor=pointer]:
                - /url: /deals/targets
            - generic [ref=e687]:
              - generic [ref=e688]:
                - button "Drag to reorder" [ref=e689]
                - generic [ref=e697]: Recent calls
                - button "Reload card" [ref=e698] [cursor=pointer]
                - button "Remove card" [ref=e704] [cursor=pointer]
              - link "View all" [ref=e711] [cursor=pointer]:
                - /url: /calls
          - status [ref=e718]
```

# Test source

```ts
  1   | import logger from '../utils/logger.js';
  2   | 
  3   | export default class BasePage
  4   | {
  5   |     constructor(page)
  6   |     {
  7   |         this.page = page;
  8   |     }
  9   | 
  10  |     async click(locator)
  11  |     {
  12  |         logger.info(`Clicking on ${locator}`);
> 13  |         await locator.click();
      |                       ^ Error: locator.click: Error: strict mode violation: getByText('Companies') resolved to 3 elements:
  14  |     }
  15  | 
  16  |     async doubleClick(locator)
  17  |     {
  18  |         logger.info(`Double Clicking on ${locator}`);
  19  |         await locator.dblClick();
  20  |     }
  21  | 
  22  |     async rightClick(locator)
  23  |     {
  24  |         logger.info(`Right Clicking on ${locator}`);
  25  |         await locator.click({button : 'right'});
  26  |     }
  27  | 
  28  |     /*
  29  |         Mouser Hover on Element without click
  30  |     */
  31  |     async hover(locator)
  32  |     {   
  33  |         logger.info(`Mouse Hover on ${locator}`);
  34  |        await locator.hover();
  35  |     }
  36  | 
  37  |     /*
  38  |         Drag Element from Source Location and Drop to target Location
  39  |     */
  40  | 
  41  |     async dragAndDrop(sourceLocator, targetLocator)
  42  |     {   
  43  |         logger.info(`Draging Element from ${sourceLocator} and Dropping Element on ${targetLocator}`);
  44  |         await sourceLocator.dragTo(targetLocator);
  45  |     }
  46  | 
  47  |     async clear(locator)
  48  |     {
  49  |         logger.info(`Clear ${locator} text box value `);
  50  |         await locator.clear();
  51  |     }
  52  | 
  53  |     async title()
  54  |     {
  55  |         return this.page.title();
  56  |     }
  57  | 
  58  |     async url()
  59  |     {
  60  |         return this.page.url();
  61  |     }
  62  | 
  63  |     /*
  64  |         Enter Test in Text box and it append text
  65  |         - it willl new text at the end (Append Text)
  66  |         RahulAmol
  67  |     */
  68  |     async type(locator, value)
  69  |     {   
  70  |         logger.info(`Entering Value in ${locator} and value is ${value}`);
  71  |         await locator.type(value);
  72  |     }
  73  | 
  74  |     /*
  75  |         fill() used to enter Text in textbox
  76  |         fill() first clear text and it enter new text.
  77  |     */
  78  | 
  79  |     async fill(locator, value)
  80  |     {
  81  |         logger.info(`Entering Value in ${locator} and value is ${value}`);
  82  |         await locator.fill(value);
  83  |     }
  84  | 
  85  |     /*
  86  |         textContent() used to capture Web Page Visible Text and hidden Text
  87  |     */
  88  | 
  89  |     async textContent(locator)
  90  |     {
  91  |         return await locator.textContent();
  92  |     }
  93  | 
  94  |     /*
  95  |         innerText() used to capture Web Page Visible Text
  96  |     */
  97  |    
  98  |     async innerText(locator)
  99  |     {
  100 |         return await locator.innerText();
  101 |     }
  102 | 
  103 |      /*
  104 |         inputValue() used to capture Text Box Text
  105 |     */
  106 |    
  107 |     async inputValue(locator)
  108 |     {
  109 |         return await locator.inputValue();
  110 |     }   
  111 | 
  112 |      /*
  113 |         getAttribute() used to capture HTML DOM Structure values
```
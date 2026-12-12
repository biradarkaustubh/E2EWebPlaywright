# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ContactPageTest.spec.js >> @e2e @Regression @contact Verify User is on Contact Page
- Location: tests\ContactPageTest.spec.js:10:5

# Error details

```
Error: locator.click: Error: strict mode violation: locator('//span[text()=\'Contacts\']') resolved to 2 elements:
    1) <span class="_navLabel_3as89_123">Contacts</span> aka getByRole('link', { name: 'Contacts', exact: true })
    2) <span class="_modelLabel_1kbzf_1">Contacts</span> aka getByText('Contacts').nth(2)

Call log:
  - waiting for locator('//span[text()=\'Contacts\']')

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
              - link "View all" [ref=e427] [cursor=pointer]:
                - /url: /calls
            - generic [ref=e434]:
              - generic [ref=e435]:
                - button "Drag to reorder" [ref=e436]
                - generic [ref=e444]: Open tasks
                - button "Reload card" [ref=e445] [cursor=pointer]
                - button "Remove card" [ref=e451] [cursor=pointer]
              - link "View all" [ref=e458] [cursor=pointer]:
                - /url: /tasks
            - generic [ref=e466]:
              - generic [ref=e467]:
                - button "Drag to reorder" [ref=e468]
                - generic [ref=e476]: Today's schedule
                - button "Reload card" [ref=e477] [cursor=pointer]
                - button "Remove card" [ref=e483] [cursor=pointer]
              - generic [ref=e489]:
                - generic [ref=e490]: Friday 4 September
                - link "Open calendar" [ref=e493] [cursor=pointer]:
                  - /url: /calendar
            - generic [ref=e500]:
              - generic [ref=e501]:
                - button "Drag to reorder" [ref=e502]
                - generic [ref=e510]: Recent contacts
                - button "Reload card" [ref=e511] [cursor=pointer]
                - button "Remove card" [ref=e517] [cursor=pointer]
              - link "View all" [ref=e524] [cursor=pointer]:
                - /url: /contacts
            - generic [ref=e532]:
              - generic [ref=e533]:
                - button "Drag to reorder" [ref=e534]
                - generic [ref=e542]: Recent deals
                - button "Reload card" [ref=e543] [cursor=pointer]
                - button "Remove card" [ref=e549] [cursor=pointer]
              - link "View all" [ref=e556] [cursor=pointer]:
                - /url: /deals
            - generic [ref=e564]:
              - generic [ref=e565]:
                - button "Drag to reorder" [ref=e566]
                - generic [ref=e574]: Recent companies
                - button "Reload card" [ref=e575] [cursor=pointer]
                - button "Remove card" [ref=e581] [cursor=pointer]
              - link "View all" [ref=e588] [cursor=pointer]:
                - /url: /companies
            - generic [ref=e596]:
              - generic [ref=e597]:
                - button "Drag to reorder" [ref=e598]
                - generic [ref=e606]: Form submissions
                - button "Reload card" [ref=e607] [cursor=pointer]
                - button "Remove card" [ref=e613] [cursor=pointer]
              - link "View all" [ref=e620] [cursor=pointer]:
                - /url: /forms
            - generic [ref=e628]:
              - generic [ref=e629]:
                - button "Drag to reorder" [ref=e630]
                - generic [ref=e638]: Deal summary
                - button "Reload card" [ref=e639] [cursor=pointer]
                - button "Remove card" [ref=e645] [cursor=pointer]
              - link "View deals" [ref=e652] [cursor=pointer]:
                - /url: /deals
            - generic [ref=e659]:
              - generic [ref=e660]:
                - button "Drag to reorder" [ref=e661]
                - generic [ref=e669]: Sales targets
                - button "Reload card" [ref=e670] [cursor=pointer]
                - button "Remove card" [ref=e676] [cursor=pointer]
              - link "View all" [ref=e683] [cursor=pointer]:
                - /url: /deals/targets
            - generic [ref=e690]:
              - generic [ref=e691]:
                - button "Drag to reorder" [ref=e692]
                - generic [ref=e700]: Recent calls
                - button "Reload card" [ref=e701] [cursor=pointer]
                - button "Remove card" [ref=e707] [cursor=pointer]
              - generic [ref=e712]:
                - link "View all" [ref=e714] [cursor=pointer]:
                  - /url: /calls
                - paragraph [ref=e716]: No calls recorded yet.
          - status [ref=e717]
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
      |                       ^ Error: locator.click: Error: strict mode violation: locator('//span[text()=\'Contacts\']') resolved to 2 elements:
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
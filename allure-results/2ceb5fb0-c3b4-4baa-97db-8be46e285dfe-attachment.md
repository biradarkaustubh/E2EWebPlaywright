# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ContactPageTest.spec.js >> @e2e @Regression @Sanity @contact create new contact
- Location: tests\ContactPageTest.spec.js:20:5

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
        - link "Free account" [ref=e130] [cursor=pointer]:
          - /url: /settings/billing/plan
        - search [ref=e134]:
          - searchbox "Search" [ref=e135]
        - button "Pinned Records" [ref=e137] [cursor=pointer]
        - button "Last accessed" [ref=e141] [cursor=pointer]
        - button "Rubbish Bin" [ref=e146] [cursor=pointer]
        - button "Support" [ref=e150] [cursor=pointer]
        - button "User menu" [ref=e154] [cursor=pointer]:
          - generic [ref=e155]: PP
    - generic [ref=e157]:
      - generic [ref=e158]:
        - heading "Good evening, Praful" [level=1] [ref=e159]
        - paragraph [ref=e160]: Friday 4 September
      - generic [ref=e161]:
        - generic [ref=e162]:
          - link "– Contacts" [ref=e163] [cursor=pointer]:
            - /url: /contacts
            - generic [ref=e172]: –
            - generic [ref=e173]: Contacts
          - link "– Companies" [ref=e174] [cursor=pointer]:
            - /url: /companies
            - generic [ref=e182]: –
            - generic [ref=e183]: Companies
          - link "– Deals" [ref=e184] [cursor=pointer]:
            - /url: /deals
            - generic [ref=e191]: –
            - generic [ref=e192]: Deals
          - link "– Tasks" [ref=e193] [cursor=pointer]:
            - /url: /tasks
            - generic [ref=e200]: –
            - generic [ref=e201]: Tasks
          - link "– Cases" [ref=e202] [cursor=pointer]:
            - /url: /cases
            - generic [ref=e209]: –
            - generic [ref=e210]: Cases
        - generic [ref=e211]:
          - generic [ref=e212]:
            - generic [ref=e214]:
              - generic [ref=e215]:
                - button "Drag to reorder" [ref=e216]
                - generic [ref=e224]: System messages
                - button "Reload card" [ref=e225] [cursor=pointer]
                - button "Remove card" [ref=e231] [cursor=pointer]
              - generic [ref=e236]:
                - generic [ref=e237]:
                  - generic [ref=e238]:
                    - generic [ref=e239]: Release Notes
                    - generic [ref=e241]:
                      - link "01/09/2026, 16:00" [ref=e242] [cursor=pointer]:
                        - /url: /calendar/day/2026-09-01
                      - link "Week view" [ref=e243] [cursor=pointer]:
                        - /url: /calendar/week/2026-09-01
                      - link "Month view" [ref=e246] [cursor=pointer]:
                        - /url: /calendar/month/2026-09-01
                  - generic [ref=e250]:
                    - heading "Release Notes - September 1st" [level=3] [ref=e251]
                    - list [ref=e252]:
                      - listitem [ref=e253]:
                        - text: We've enabled our
                        - strong [ref=e254]: Quickbooks
                        - text: integration. If you are a user of Quickbooks you can now connect it to your FreeCRM account (Pro only).
                      - listitem [ref=e255]: You can now determine that an unanswered incoming call will be routed to another phone number, or that calls within a certain time are directly routed to another phone (or to voicemail).
                - generic [ref=e256]:
                  - generic [ref=e257]:
                    - generic [ref=e258]: Release Notes
                    - generic [ref=e260]:
                      - link "01/09/2026, 06:01" [ref=e261] [cursor=pointer]:
                        - /url: /calendar/day/2026-09-01
                      - link "Week view" [ref=e262] [cursor=pointer]:
                        - /url: /calendar/week/2026-09-01
                      - link "Month view" [ref=e265] [cursor=pointer]:
                        - /url: /calendar/month/2026-09-01
                  - generic [ref=e269]:
                    - heading "Release Notes - August 31st" [level=3] [ref=e270]
                    - paragraph [ref=e271]:
                      - text: We've made our
                      - strong [ref=e272]: new
                      - text: user interface the default one for FreeCRM! We hope you like it. Please report any issues you encounter to us via the support link at the top right.
                    - paragraph [ref=e273]:
                      - text: If you feel that you must go back to the old you, you can do it via the profile menu (top right menu) - Select the
                      - emphasis [ref=e274]: Back to the Old UI
                      - text: option. Keep in mind the old UI will not be receiving any more updates and although we'll keep it going for now, it will fall behind very quickly.
                - generic [ref=e275]:
                  - generic [ref=e276]:
                    - generic [ref=e277]: Release Notes
                    - generic [ref=e279]:
                      - link "29/08/2026, 04:18" [ref=e280] [cursor=pointer]:
                        - /url: /calendar/day/2026-08-29
                      - link "Week view" [ref=e281] [cursor=pointer]:
                        - /url: /calendar/week/2026-08-29
                      - link "Month view" [ref=e284] [cursor=pointer]:
                        - /url: /calendar/month/2026-08-29
                  - generic [ref=e288]:
                    - heading "Release Notes - August 28th" [level=3] [ref=e289]
                    - paragraph [ref=e290]:
                      - text: The following are now available on the
                      - strong [ref=e291]: new
                      - text: user interface.
                    - list [ref=e292]:
                      - listitem [ref=e293]:
                        - strong [ref=e294]: Video Conferencing
                        - text: "- Pro accounts can now create configure the video conferencing system they use and have it auto create meeting links when prospects schedule a meeting with them using their public scheduling pages. We currently support Google Meet, Zoom, Microsoft Teams and Zoho Meetings."
                      - listitem [ref=e295]:
                        - text: When creating content templates you can now press
                        - code [ref=e296]: "#"
                        - text: and select to insert an unsubscribe block or include a link to one of your public scheduling calendars.
                      - listitem [ref=e297]: If you are using the AI component, you can now have it suggest a call script when creating a call to a contact.
                      - listitem [ref=e298]: You can now see latest form submissions on the home page.
                - generic [ref=e299]:
                  - generic [ref=e300]:
                    - generic [ref=e301]: Release Notes
                    - generic [ref=e303]:
                      - link "25/08/2026, 21:56" [ref=e304] [cursor=pointer]:
                        - /url: /calendar/day/2026-08-25
                      - link "Week view" [ref=e305] [cursor=pointer]:
                        - /url: /calendar/week/2026-08-25
                      - link "Month view" [ref=e308] [cursor=pointer]:
                        - /url: /calendar/month/2026-08-25
                  - generic [ref=e312]:
                    - heading "Release Notes - August 25th" [level=3] [ref=e313]
                    - paragraph [ref=e314]: Over the last few weeks we've silently released and updated our new user interface and added new features. We have resolved many issues that came up in testing and are happy to report we're very close to making this new interface the default one. You will still have access to the old interface once we make the switch but it will no longer receive any updates.
                    - list [ref=e315]:
                      - listitem [ref=e316]:
                        - strong [ref=e317]: Public Scheduling
                        - text: "- Pro accounts can now create public scheduling links where anyone can schedule a meeting or block time in your calendar, while maintaining a full sync with the CRM data. See the"
                        - strong [ref=e318]: Scheduling
                        - text: section under Settings.
                      - listitem [ref=e319]: Microsoft 365 Calendar Sync is now available along side Google. You can find the configuration for it under Settings as well.
                      - listitem [ref=e320]: We added file field to forms where you can have documents sent to you when a form is filled, automatically associated to the contact and even tagged if required.
                      - listitem [ref=e321]: Campaign templates can now define dynamic attachments - a file can be sent individually to members of a campaign based on tagged documents associated with them. We will create a use case report for this soon to show how this can be useful to generate email campaigns with individual file attachments.
                - generic [ref=e322]:
                  - generic [ref=e323]:
                    - generic [ref=e324]: Release Notes
                    - generic [ref=e326]:
                      - link "15/07/2026, 00:11" [ref=e327] [cursor=pointer]:
                        - /url: /calendar/day/2026-07-15
                      - link "Week view" [ref=e328] [cursor=pointer]:
                        - /url: /calendar/week/2026-07-15
                      - link "Month view" [ref=e331] [cursor=pointer]:
                        - /url: /calendar/month/2026-07-15
                  - generic [ref=e335]:
                    - heading "Release Notes - July 15th" [level=3] [ref=e336]
                    - paragraph [ref=e337]: This is our biggest release in a long time! We've also completed our infrastructure upgrade which will help us maintain a better quality service in the long term.
                    - paragraph [ref=e338]:
                      - text: First, we have a new user interface in beta. You can access it now at
                      - link "https://new.freecrm.com" [ref=e339] [cursor=pointer]:
                        - /url: https://new.freecrm.com
                      - text: . Your same login applies.
                    - list [ref=e340]:
                      - listitem [ref=e341]: You can now send MMS messages if you are signed up for telephony and SMS.
                      - listitem [ref=e342]: You can now integrate your AI Provider API key to open up AI assistance within the CRM. It can help you draft emails, messages and offer suggested next steps for Contacts.
                    - paragraph [ref=e343]: "In the new user interface you will also find:"
                    - list [ref=e344]:
                      - listitem [ref=e345]: Automation - automate your processes and workflows! See under Settings for the new configuration.
                - generic [ref=e346]:
                  - generic [ref=e347]:
                    - generic [ref=e348]: Release Notes
                    - generic [ref=e350]:
                      - link "20/05/2026, 23:38" [ref=e351] [cursor=pointer]:
                        - /url: /calendar/day/2026-05-20
                      - link "Week view" [ref=e352] [cursor=pointer]:
                        - /url: /calendar/week/2026-05-20
                      - link "Month view" [ref=e355] [cursor=pointer]:
                        - /url: /calendar/month/2026-05-20
                  - generic [ref=e359]:
                    - heading "Release Notes - May 18th" [level=3] [ref=e360]
                    - list [ref=e361]:
                      - listitem [ref=e362]: You can now save your searches and view as private. They will not be shared with other users in your account.
                      - listitem [ref=e363]: Major overhaul of Google calendar sync to improve the immediacy of syncing events to and from the CRM and Google Calendar.
                - generic [ref=e364]:
                  - generic [ref=e365]:
                    - generic [ref=e366]: Release Notes
                    - generic [ref=e368]:
                      - link "28/04/2026, 17:50" [ref=e369] [cursor=pointer]:
                        - /url: /calendar/day/2026-04-28
                      - link "Week view" [ref=e370] [cursor=pointer]:
                        - /url: /calendar/week/2026-04-28
                      - link "Month view" [ref=e373] [cursor=pointer]:
                        - /url: /calendar/month/2026-04-28
                  - generic [ref=e377]:
                    - heading "Release Notes - April 28th" [level=3] [ref=e378]
                    - list [ref=e379]:
                      - listitem [ref=e380]: We upgraded our infrastructure to make releasing updates more seamless in future.
                      - listitem [ref=e381]: Resolved an issue with 3+way calling
                - generic [ref=e382]:
                  - generic [ref=e383]:
                    - generic [ref=e384]: Release Notes
                    - generic [ref=e386]:
                      - link "12/02/2026, 17:16" [ref=e387] [cursor=pointer]:
                        - /url: /calendar/day/2026-02-12
                      - link "Week view" [ref=e388] [cursor=pointer]:
                        - /url: /calendar/week/2026-02-12
                      - link "Month view" [ref=e391] [cursor=pointer]:
                        - /url: /calendar/month/2026-02-12
                  - generic [ref=e395]:
                    - heading "Release Notes - Feb 12th" [level=3] [ref=e396]
                    - list [ref=e397]:
                      - listitem [ref=e398]: You can now format number fields as "money" with added currency. If a value in the field cannot be formatted as money it will be shows as-is.
                - generic [ref=e399]:
                  - generic [ref=e400]:
                    - generic [ref=e401]: Release Notes
                    - generic [ref=e403]:
                      - link "04/02/2026, 15:04" [ref=e404] [cursor=pointer]:
                        - /url: /calendar/day/2026-02-04
                      - link "Week view" [ref=e405] [cursor=pointer]:
                        - /url: /calendar/week/2026-02-04
                      - link "Month view" [ref=e408] [cursor=pointer]:
                        - /url: /calendar/month/2026-02-04
                  - generic [ref=e412]:
                    - heading "Release Notes - Feb 4th" [level=3] [ref=e413]
                    - list [ref=e414]:
                      - listitem [ref=e415]: Resolve some issues with filtering data (empty values, filtering by user assignment)
                      - listitem [ref=e416]: Resolved issue when creating new Content Templates where the form sometimes would retain the previously loaded one.
                - generic [ref=e417]:
                  - generic [ref=e418]:
                    - generic [ref=e419]: Release Notes
                    - generic [ref=e421]:
                      - link "27/01/2026, 16:44" [ref=e422] [cursor=pointer]:
                        - /url: /calendar/day/2026-01-27
                      - link "Week view" [ref=e423] [cursor=pointer]:
                        - /url: /calendar/week/2026-01-27
                      - link "Month view" [ref=e426] [cursor=pointer]:
                        - /url: /calendar/month/2026-01-27
                  - generic [ref=e430]:
                    - heading "Release Notes - Jan 27th" [level=3] [ref=e431]
                    - list [ref=e432]:
                      - listitem [ref=e433]: We added the Data Exporter security role. To keep existing functionality all users are assigned this role, but as an admin you can remove that role from users in your account to prevent them from exporting data.
                - generic [ref=e434]:
                  - generic [ref=e435]:
                    - generic [ref=e436]: Release Notes
                    - generic [ref=e438]:
                      - link "06/01/2026, 04:52" [ref=e439] [cursor=pointer]:
                        - /url: /calendar/day/2026-01-06
                      - link "Week view" [ref=e440] [cursor=pointer]:
                        - /url: /calendar/week/2026-01-06
                      - link "Month view" [ref=e443] [cursor=pointer]:
                        - /url: /calendar/month/2026-01-06
                  - generic [ref=e447]:
                    - heading "Release Notes - Jan 5th" [level=3] [ref=e448]
                    - list [ref=e449]:
                      - listitem [ref=e450]: Google Calendar Sync now works both ways. Events created will be created in Google Calendar and vice versa of course.
                      - listitem [ref=e451]: Filtering for tags now allows selecting multiple tags.
            - generic [ref=e453]:
              - generic [ref=e454]:
                - button "Drag to reorder" [ref=e455]
                - generic [ref=e463]: Activity stream
                - button "Reload card" [ref=e464] [cursor=pointer]
                - button "Remove card" [ref=e470] [cursor=pointer]
              - generic [ref=e476]:
                - generic [ref=e477]: Contacts
                - button "Change model type" [ref=e478] [cursor=pointer]
            - generic [ref=e489]:
              - generic [ref=e490]:
                - button "Drag to reorder" [ref=e491]
                - generic [ref=e499]: Call queue
                - button "Reload card" [ref=e500] [cursor=pointer]
                - button "Remove card" [ref=e506] [cursor=pointer]
              - generic [ref=e511]:
                - link "Open calls" [ref=e513] [cursor=pointer]:
                  - /url: /calls
                - paragraph [ref=e515]: Call queue is empty.
            - generic [ref=e517]:
              - generic [ref=e518]:
                - button "Drag to reorder" [ref=e519]
                - generic [ref=e527]: Deal pipeline
                - button "Reload card" [ref=e528] [cursor=pointer]
                - button "Remove card" [ref=e534] [cursor=pointer]
              - generic [ref=e540]:
                - generic [ref=e541]: Deals by stage
                - link "View all" [ref=e542] [cursor=pointer]:
                  - /url: /deals
            - generic [ref=e549]:
              - generic [ref=e550]:
                - button "Drag to reorder" [ref=e551]
                - generic [ref=e559]: SMS messages
                - button "Reload card" [ref=e560] [cursor=pointer]
                - button "Remove card" [ref=e566] [cursor=pointer]
              - generic [ref=e571]:
                - link "Open messages" [ref=e573] [cursor=pointer]:
                  - /url: /messages
                - paragraph [ref=e575]: No incoming SMS messages.
            - generic [ref=e577]:
              - generic [ref=e578]:
                - button "Drag to reorder" [ref=e579]
                - generic [ref=e587]: WhatsApp messages
                - button "Reload card" [ref=e588] [cursor=pointer]
                - button "Remove card" [ref=e594] [cursor=pointer]
              - generic [ref=e599]:
                - link "Open messages" [ref=e601] [cursor=pointer]:
                  - /url: /messages
                - paragraph [ref=e603]: No WhatsApp messages.
            - generic [ref=e605]:
              - generic [ref=e606]:
                - button "Drag to reorder" [ref=e607]
                - generic [ref=e615]: Upcoming calls
                - button "Reload card" [ref=e616] [cursor=pointer]
                - button "Remove card" [ref=e622] [cursor=pointer]
              - link "View all" [ref=e629] [cursor=pointer]:
                - /url: /calls
            - generic [ref=e636]:
              - generic [ref=e637]:
                - button "Drag to reorder" [ref=e638]
                - generic [ref=e646]: Open tasks
                - button "Reload card" [ref=e647] [cursor=pointer]
                - button "Remove card" [ref=e653] [cursor=pointer]
              - link "View all" [ref=e660] [cursor=pointer]:
                - /url: /tasks
            - generic [ref=e668]:
              - generic [ref=e669]:
                - button "Drag to reorder" [ref=e670]
                - generic [ref=e678]: Today's schedule
                - button "Reload card" [ref=e679] [cursor=pointer]
                - button "Remove card" [ref=e685] [cursor=pointer]
              - generic [ref=e691]:
                - generic [ref=e692]: Friday 4 September
                - link "Open calendar" [ref=e695] [cursor=pointer]:
                  - /url: /calendar
            - generic [ref=e702]:
              - generic [ref=e703]:
                - button "Drag to reorder" [ref=e704]
                - generic [ref=e712]: Recent contacts
                - button "Reload card" [ref=e713] [cursor=pointer]
                - button "Remove card" [ref=e719] [cursor=pointer]
              - link "View all" [ref=e726] [cursor=pointer]:
                - /url: /contacts
            - generic [ref=e734]:
              - generic [ref=e735]:
                - button "Drag to reorder" [ref=e736]
                - generic [ref=e744]: Recent deals
                - button "Reload card" [ref=e745] [cursor=pointer]
                - button "Remove card" [ref=e751] [cursor=pointer]
              - link "View all" [ref=e758] [cursor=pointer]:
                - /url: /deals
            - generic [ref=e766]:
              - generic [ref=e767]:
                - button "Drag to reorder" [ref=e768]
                - generic [ref=e776]: Recent companies
                - button "Reload card" [ref=e777] [cursor=pointer]
                - button "Remove card" [ref=e783] [cursor=pointer]
              - link "View all" [ref=e790] [cursor=pointer]:
                - /url: /companies
            - generic [ref=e798]:
              - generic [ref=e799]:
                - button "Drag to reorder" [ref=e800]
                - generic [ref=e808]: Form submissions
                - button "Reload card" [ref=e809] [cursor=pointer]
                - button "Remove card" [ref=e815] [cursor=pointer]
              - link "View all" [ref=e822] [cursor=pointer]:
                - /url: /forms
            - generic [ref=e830]:
              - generic [ref=e831]:
                - button "Drag to reorder" [ref=e832]
                - generic [ref=e840]: Deal summary
                - button "Reload card" [ref=e841] [cursor=pointer]
                - button "Remove card" [ref=e847] [cursor=pointer]
              - link "View deals" [ref=e854] [cursor=pointer]:
                - /url: /deals
            - generic [ref=e861]:
              - generic [ref=e862]:
                - button "Drag to reorder" [ref=e863]
                - generic [ref=e871]: Sales targets
                - button "Reload card" [ref=e872] [cursor=pointer]
                - button "Remove card" [ref=e878] [cursor=pointer]
              - link "View all" [ref=e885] [cursor=pointer]:
                - /url: /deals/targets
            - generic [ref=e892]:
              - generic [ref=e893]:
                - button "Drag to reorder" [ref=e894]
                - generic [ref=e902]: Recent calls
                - button "Reload card" [ref=e903] [cursor=pointer]
                - button "Remove card" [ref=e909] [cursor=pointer]
              - link "View all" [ref=e916] [cursor=pointer]:
                - /url: /calls
          - status [ref=e923]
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
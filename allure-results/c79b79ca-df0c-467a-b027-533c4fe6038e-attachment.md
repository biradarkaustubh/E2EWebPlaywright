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
            - generic [ref=e217]:
              - generic [ref=e218]:
                - button "Drag to reorder" [ref=e219]
                - generic [ref=e227]: System messages
                - button "Reload card" [ref=e228] [cursor=pointer]
                - button "Remove card" [ref=e234] [cursor=pointer]
              - generic [ref=e239]:
                - generic [ref=e240]:
                  - generic [ref=e241]:
                    - generic [ref=e242]: Release Notes
                    - generic [ref=e244]:
                      - link "01/09/2026, 16:00" [ref=e245] [cursor=pointer]:
                        - /url: /calendar/day/2026-09-01
                      - link "Week view" [ref=e246] [cursor=pointer]:
                        - /url: /calendar/week/2026-09-01
                      - link "Month view" [ref=e249] [cursor=pointer]:
                        - /url: /calendar/month/2026-09-01
                  - generic [ref=e253]:
                    - heading "Release Notes - September 1st" [level=3] [ref=e254]
                    - list [ref=e255]:
                      - listitem [ref=e256]:
                        - text: We've enabled our
                        - strong [ref=e257]: Quickbooks
                        - text: integration. If you are a user of Quickbooks you can now connect it to your FreeCRM account (Pro only).
                      - listitem [ref=e258]: You can now determine that an unanswered incoming call will be routed to another phone number, or that calls within a certain time are directly routed to another phone (or to voicemail).
                - generic [ref=e259]:
                  - generic [ref=e260]:
                    - generic [ref=e261]: Release Notes
                    - generic [ref=e263]:
                      - link "01/09/2026, 06:01" [ref=e264] [cursor=pointer]:
                        - /url: /calendar/day/2026-09-01
                      - link "Week view" [ref=e265] [cursor=pointer]:
                        - /url: /calendar/week/2026-09-01
                      - link "Month view" [ref=e268] [cursor=pointer]:
                        - /url: /calendar/month/2026-09-01
                  - generic [ref=e272]:
                    - heading "Release Notes - August 31st" [level=3] [ref=e273]
                    - paragraph [ref=e274]:
                      - text: We've made our
                      - strong [ref=e275]: new
                      - text: user interface the default one for FreeCRM! We hope you like it. Please report any issues you encounter to us via the support link at the top right.
                    - paragraph [ref=e276]:
                      - text: If you feel that you must go back to the old you, you can do it via the profile menu (top right menu) - Select the
                      - emphasis [ref=e277]: Back to the Old UI
                      - text: option. Keep in mind the old UI will not be receiving any more updates and although we'll keep it going for now, it will fall behind very quickly.
                - generic [ref=e278]:
                  - generic [ref=e279]:
                    - generic [ref=e280]: Release Notes
                    - generic [ref=e282]:
                      - link "29/08/2026, 04:18" [ref=e283] [cursor=pointer]:
                        - /url: /calendar/day/2026-08-29
                      - link "Week view" [ref=e284] [cursor=pointer]:
                        - /url: /calendar/week/2026-08-29
                      - link "Month view" [ref=e287] [cursor=pointer]:
                        - /url: /calendar/month/2026-08-29
                  - generic [ref=e291]:
                    - heading "Release Notes - August 28th" [level=3] [ref=e292]
                    - paragraph [ref=e293]:
                      - text: The following are now available on the
                      - strong [ref=e294]: new
                      - text: user interface.
                    - list [ref=e295]:
                      - listitem [ref=e296]:
                        - strong [ref=e297]: Video Conferencing
                        - text: "- Pro accounts can now create configure the video conferencing system they use and have it auto create meeting links when prospects schedule a meeting with them using their public scheduling pages. We currently support Google Meet, Zoom, Microsoft Teams and Zoho Meetings."
                      - listitem [ref=e298]:
                        - text: When creating content templates you can now press
                        - code [ref=e299]: "#"
                        - text: and select to insert an unsubscribe block or include a link to one of your public scheduling calendars.
                      - listitem [ref=e300]: If you are using the AI component, you can now have it suggest a call script when creating a call to a contact.
                      - listitem [ref=e301]: You can now see latest form submissions on the home page.
                - generic [ref=e302]:
                  - generic [ref=e303]:
                    - generic [ref=e304]: Release Notes
                    - generic [ref=e306]:
                      - link "25/08/2026, 21:56" [ref=e307] [cursor=pointer]:
                        - /url: /calendar/day/2026-08-25
                      - link "Week view" [ref=e308] [cursor=pointer]:
                        - /url: /calendar/week/2026-08-25
                      - link "Month view" [ref=e311] [cursor=pointer]:
                        - /url: /calendar/month/2026-08-25
                  - generic [ref=e315]:
                    - heading "Release Notes - August 25th" [level=3] [ref=e316]
                    - paragraph [ref=e317]: Over the last few weeks we've silently released and updated our new user interface and added new features. We have resolved many issues that came up in testing and are happy to report we're very close to making this new interface the default one. You will still have access to the old interface once we make the switch but it will no longer receive any updates.
                    - list [ref=e318]:
                      - listitem [ref=e319]:
                        - strong [ref=e320]: Public Scheduling
                        - text: "- Pro accounts can now create public scheduling links where anyone can schedule a meeting or block time in your calendar, while maintaining a full sync with the CRM data. See the"
                        - strong [ref=e321]: Scheduling
                        - text: section under Settings.
                      - listitem [ref=e322]: Microsoft 365 Calendar Sync is now available along side Google. You can find the configuration for it under Settings as well.
                      - listitem [ref=e323]: We added file field to forms where you can have documents sent to you when a form is filled, automatically associated to the contact and even tagged if required.
                      - listitem [ref=e324]: Campaign templates can now define dynamic attachments - a file can be sent individually to members of a campaign based on tagged documents associated with them. We will create a use case report for this soon to show how this can be useful to generate email campaigns with individual file attachments.
                - generic [ref=e325]:
                  - generic [ref=e326]:
                    - generic [ref=e327]: Release Notes
                    - generic [ref=e329]:
                      - link "15/07/2026, 00:11" [ref=e330] [cursor=pointer]:
                        - /url: /calendar/day/2026-07-15
                      - link "Week view" [ref=e331] [cursor=pointer]:
                        - /url: /calendar/week/2026-07-15
                      - link "Month view" [ref=e334] [cursor=pointer]:
                        - /url: /calendar/month/2026-07-15
                  - generic [ref=e338]:
                    - heading "Release Notes - July 15th" [level=3] [ref=e339]
                    - paragraph [ref=e340]: This is our biggest release in a long time! We've also completed our infrastructure upgrade which will help us maintain a better quality service in the long term.
                    - paragraph [ref=e341]:
                      - text: First, we have a new user interface in beta. You can access it now at
                      - link "https://new.freecrm.com" [ref=e342] [cursor=pointer]:
                        - /url: https://new.freecrm.com
                      - text: . Your same login applies.
                    - list [ref=e343]:
                      - listitem [ref=e344]: You can now send MMS messages if you are signed up for telephony and SMS.
                      - listitem [ref=e345]: You can now integrate your AI Provider API key to open up AI assistance within the CRM. It can help you draft emails, messages and offer suggested next steps for Contacts.
                    - paragraph [ref=e346]: "In the new user interface you will also find:"
                    - list [ref=e347]:
                      - listitem [ref=e348]: Automation - automate your processes and workflows! See under Settings for the new configuration.
                - generic [ref=e349]:
                  - generic [ref=e350]:
                    - generic [ref=e351]: Release Notes
                    - generic [ref=e353]:
                      - link "20/05/2026, 23:38" [ref=e354] [cursor=pointer]:
                        - /url: /calendar/day/2026-05-20
                      - link "Week view" [ref=e355] [cursor=pointer]:
                        - /url: /calendar/week/2026-05-20
                      - link "Month view" [ref=e358] [cursor=pointer]:
                        - /url: /calendar/month/2026-05-20
                  - generic [ref=e362]:
                    - heading "Release Notes - May 18th" [level=3] [ref=e363]
                    - list [ref=e364]:
                      - listitem [ref=e365]: You can now save your searches and view as private. They will not be shared with other users in your account.
                      - listitem [ref=e366]: Major overhaul of Google calendar sync to improve the immediacy of syncing events to and from the CRM and Google Calendar.
                - generic [ref=e367]:
                  - generic [ref=e368]:
                    - generic [ref=e369]: Release Notes
                    - generic [ref=e371]:
                      - link "28/04/2026, 17:50" [ref=e372] [cursor=pointer]:
                        - /url: /calendar/day/2026-04-28
                      - link "Week view" [ref=e373] [cursor=pointer]:
                        - /url: /calendar/week/2026-04-28
                      - link "Month view" [ref=e376] [cursor=pointer]:
                        - /url: /calendar/month/2026-04-28
                  - generic [ref=e380]:
                    - heading "Release Notes - April 28th" [level=3] [ref=e381]
                    - list [ref=e382]:
                      - listitem [ref=e383]: We upgraded our infrastructure to make releasing updates more seamless in future.
                      - listitem [ref=e384]: Resolved an issue with 3+way calling
                - generic [ref=e385]:
                  - generic [ref=e386]:
                    - generic [ref=e387]: Release Notes
                    - generic [ref=e389]:
                      - link "12/02/2026, 17:16" [ref=e390] [cursor=pointer]:
                        - /url: /calendar/day/2026-02-12
                      - link "Week view" [ref=e391] [cursor=pointer]:
                        - /url: /calendar/week/2026-02-12
                      - link "Month view" [ref=e394] [cursor=pointer]:
                        - /url: /calendar/month/2026-02-12
                  - generic [ref=e398]:
                    - heading "Release Notes - Feb 12th" [level=3] [ref=e399]
                    - list [ref=e400]:
                      - listitem [ref=e401]: You can now format number fields as "money" with added currency. If a value in the field cannot be formatted as money it will be shows as-is.
                - generic [ref=e402]:
                  - generic [ref=e403]:
                    - generic [ref=e404]: Release Notes
                    - generic [ref=e406]:
                      - link "04/02/2026, 15:04" [ref=e407] [cursor=pointer]:
                        - /url: /calendar/day/2026-02-04
                      - link "Week view" [ref=e408] [cursor=pointer]:
                        - /url: /calendar/week/2026-02-04
                      - link "Month view" [ref=e411] [cursor=pointer]:
                        - /url: /calendar/month/2026-02-04
                  - generic [ref=e415]:
                    - heading "Release Notes - Feb 4th" [level=3] [ref=e416]
                    - list [ref=e417]:
                      - listitem [ref=e418]: Resolve some issues with filtering data (empty values, filtering by user assignment)
                      - listitem [ref=e419]: Resolved issue when creating new Content Templates where the form sometimes would retain the previously loaded one.
                - generic [ref=e420]:
                  - generic [ref=e421]:
                    - generic [ref=e422]: Release Notes
                    - generic [ref=e424]:
                      - link "27/01/2026, 16:44" [ref=e425] [cursor=pointer]:
                        - /url: /calendar/day/2026-01-27
                      - link "Week view" [ref=e426] [cursor=pointer]:
                        - /url: /calendar/week/2026-01-27
                      - link "Month view" [ref=e429] [cursor=pointer]:
                        - /url: /calendar/month/2026-01-27
                  - generic [ref=e433]:
                    - heading "Release Notes - Jan 27th" [level=3] [ref=e434]
                    - list [ref=e435]:
                      - listitem [ref=e436]: We added the Data Exporter security role. To keep existing functionality all users are assigned this role, but as an admin you can remove that role from users in your account to prevent them from exporting data.
                - generic [ref=e437]:
                  - generic [ref=e438]:
                    - generic [ref=e439]: Release Notes
                    - generic [ref=e441]:
                      - link "06/01/2026, 04:52" [ref=e442] [cursor=pointer]:
                        - /url: /calendar/day/2026-01-06
                      - link "Week view" [ref=e443] [cursor=pointer]:
                        - /url: /calendar/week/2026-01-06
                      - link "Month view" [ref=e446] [cursor=pointer]:
                        - /url: /calendar/month/2026-01-06
                  - generic [ref=e450]:
                    - heading "Release Notes - Jan 5th" [level=3] [ref=e451]
                    - list [ref=e452]:
                      - listitem [ref=e453]: Google Calendar Sync now works both ways. Events created will be created in Google Calendar and vice versa of course.
                      - listitem [ref=e454]: Filtering for tags now allows selecting multiple tags.
            - generic [ref=e456]:
              - generic [ref=e457]:
                - button "Drag to reorder" [ref=e458]
                - generic [ref=e466]: Activity stream
                - button "Reload card" [ref=e467] [cursor=pointer]
                - button "Remove card" [ref=e473] [cursor=pointer]
              - generic [ref=e479]:
                - generic [ref=e480]: Contacts
                - button "Change model type" [ref=e481] [cursor=pointer]
            - generic [ref=e492]:
              - generic [ref=e493]:
                - button "Drag to reorder" [ref=e494]
                - generic [ref=e502]: Call queue
                - button "Reload card" [ref=e503] [cursor=pointer]
                - button "Remove card" [ref=e509] [cursor=pointer]
              - link "Open calls" [ref=e516] [cursor=pointer]:
                - /url: /calls
            - generic [ref=e523]:
              - generic [ref=e524]:
                - button "Drag to reorder" [ref=e525]
                - generic [ref=e533]: Deal pipeline
                - button "Reload card" [ref=e534] [cursor=pointer]
                - button "Remove card" [ref=e540] [cursor=pointer]
              - generic [ref=e546]:
                - generic [ref=e547]: Deals by stage
                - link "View all" [ref=e548] [cursor=pointer]:
                  - /url: /deals
            - generic [ref=e555]:
              - generic [ref=e556]:
                - button "Drag to reorder" [ref=e557]
                - generic [ref=e565]: SMS messages
                - button "Reload card" [ref=e566] [cursor=pointer]
                - button "Remove card" [ref=e572] [cursor=pointer]
              - generic [ref=e577]:
                - link "Open messages" [ref=e579] [cursor=pointer]:
                  - /url: /messages
                - paragraph [ref=e581]: No incoming SMS messages.
            - generic [ref=e583]:
              - generic [ref=e584]:
                - button "Drag to reorder" [ref=e585]
                - generic [ref=e593]: WhatsApp messages
                - button "Reload card" [ref=e594] [cursor=pointer]
                - button "Remove card" [ref=e600] [cursor=pointer]
              - generic [ref=e605]:
                - link "Open messages" [ref=e607] [cursor=pointer]:
                  - /url: /messages
                - paragraph [ref=e609]: No WhatsApp messages.
            - generic [ref=e611]:
              - generic [ref=e612]:
                - button "Drag to reorder" [ref=e613]
                - generic [ref=e621]: Upcoming calls
                - button "Reload card" [ref=e622] [cursor=pointer]
                - button "Remove card" [ref=e628] [cursor=pointer]
              - generic [ref=e633]:
                - link "View all" [ref=e635] [cursor=pointer]:
                  - /url: /calls
                - paragraph [ref=e637]: No upcoming calls scheduled.
            - generic [ref=e639]:
              - generic [ref=e640]:
                - button "Drag to reorder" [ref=e641]
                - generic [ref=e649]: Open tasks
                - button "Reload card" [ref=e650] [cursor=pointer]
                - button "Remove card" [ref=e656] [cursor=pointer]
              - link "View all" [ref=e663] [cursor=pointer]:
                - /url: /tasks
            - generic [ref=e671]:
              - generic [ref=e672]:
                - button "Drag to reorder" [ref=e673]
                - generic [ref=e681]: Today's schedule
                - button "Reload card" [ref=e682] [cursor=pointer]
                - button "Remove card" [ref=e688] [cursor=pointer]
              - generic [ref=e694]:
                - generic [ref=e695]: Friday 4 September
                - link "Open calendar" [ref=e698] [cursor=pointer]:
                  - /url: /calendar
            - generic [ref=e705]:
              - generic [ref=e706]:
                - button "Drag to reorder" [ref=e707]
                - generic [ref=e715]: Recent contacts
                - button "Reload card" [ref=e716] [cursor=pointer]
                - button "Remove card" [ref=e722] [cursor=pointer]
              - link "View all" [ref=e729] [cursor=pointer]:
                - /url: /contacts
            - generic [ref=e737]:
              - generic [ref=e738]:
                - button "Drag to reorder" [ref=e739]
                - generic [ref=e747]: Recent deals
                - button "Reload card" [ref=e748] [cursor=pointer]
                - button "Remove card" [ref=e754] [cursor=pointer]
              - link "View all" [ref=e761] [cursor=pointer]:
                - /url: /deals
            - generic [ref=e769]:
              - generic [ref=e770]:
                - button "Drag to reorder" [ref=e771]
                - generic [ref=e779]: Recent companies
                - button "Reload card" [ref=e780] [cursor=pointer]
                - button "Remove card" [ref=e786] [cursor=pointer]
              - link "View all" [ref=e793] [cursor=pointer]:
                - /url: /companies
            - generic [ref=e801]:
              - generic [ref=e802]:
                - button "Drag to reorder" [ref=e803]
                - generic [ref=e811]: Form submissions
                - button "Reload card" [ref=e812] [cursor=pointer]
                - button "Remove card" [ref=e818] [cursor=pointer]
              - link "View all" [ref=e825] [cursor=pointer]:
                - /url: /forms
            - generic [ref=e833]:
              - generic [ref=e834]:
                - button "Drag to reorder" [ref=e835]
                - generic [ref=e843]: Deal summary
                - button "Reload card" [ref=e844] [cursor=pointer]
                - button "Remove card" [ref=e850] [cursor=pointer]
              - link "View deals" [ref=e857] [cursor=pointer]:
                - /url: /deals
            - generic [ref=e864]:
              - generic [ref=e865]:
                - button "Drag to reorder" [ref=e866]
                - generic [ref=e874]: Sales targets
                - button "Reload card" [ref=e875] [cursor=pointer]
                - button "Remove card" [ref=e881] [cursor=pointer]
              - link "View all" [ref=e888] [cursor=pointer]:
                - /url: /deals/targets
            - generic [ref=e895]:
              - generic [ref=e896]:
                - button "Drag to reorder" [ref=e897]
                - generic [ref=e905]: Recent calls
                - button "Reload card" [ref=e906] [cursor=pointer]
                - button "Remove card" [ref=e912] [cursor=pointer]
              - link "View all" [ref=e919] [cursor=pointer]:
                - /url: /calls
          - status [ref=e926]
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
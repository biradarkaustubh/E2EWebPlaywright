import  BasePage from './BasePage.js';

export default class ContactPage extends BasePage
{   

    constructor(page)
    {
        super(page);

        this.contactLink = page.locator("//span[text()='Contacts']");

        this.createButton = page.locator("//button[text()='Create']");

        this.firstName = page.locator("#first-name");

        this.lastName = page.locator("#last-name");

        this.email = page.getByPlaceholder("Email");

        this.saveButton = page.locator("//button[text()='Save']");
    }

    async clickOnContactLink()
    {
        await this.click(this.contactLink);
    }

    async clickOnCreateButton()
    {
        await this.click(this.createButton);
    }

    async enterFirstName(firstName)
    {
        await this.fill(this.firstName, firstName);
    }

    async enterLastName(lastName)
    {
        await this.fill(this.lastName, lastName);
    }

    async enterEmail(email)
    {
        await this.fill(this.email, email);
    }

    async clickOnSaveButton()
    {
        await this.click(this.saveButton);
    }

}
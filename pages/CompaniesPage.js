import BasePage from './BasePage.js'

export default class CompaniesPage extends BasePage
{
    constructor(page)
    {
        super(page);

        this.companiesLink = page.locator("//span[text()='Companies']");
        this.createButton = page.locator("//button[text()='Create']");
        this.name = page.locator("#name");
        this.website = page.getByPlaceholder("https://");
        this.address = page.getByPlaceholder("Street address");

        this.city = page.getByPlaceholder("City");
        this.state = page.getByPlaceholder("State / Province");
        this.pincode = page.getByPlaceholder("Postal code");
        this.email = page.getByPlaceholder("Email");
        
        this.saveButton = page.locator("//button[text()='Save']");

    }

    async clickOnCompaniesLink()
    {
        await this.click(this.companiesLink);
    }

    async clickOnCreateButton()
    {
        await this.click(this.createButton);
    }

    async enterCompanyName(name)
    {
        await this.fill(this.name, name);
    }

    async enterWebsite(website)
    {
        await this.fill(this.website, website);
    }

    async enterAddress(address)
    {
        await this.fill(this.address, address);
    }
    
    async enterCity(city)
    {
        await this.fill(this.city, city);
    }

    async enterState(state)
    {
        await this.fill(this.state, state);
    }

    enterZipcode = async (pincode)=>{
        await this.fill(this.pincode, pincode);
    }

    enterEmail = async (email)=>{
        await this.fill(this.email, email);
    }

    clickOnSaveButton = async ()=>{
        await this.click(this.saveButton);
    }


}
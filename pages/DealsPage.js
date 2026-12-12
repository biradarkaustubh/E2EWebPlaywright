import BasePage from './BasePage.js';

export default class DealsPage extends BasePage
{   
    constructor(page)
    {
        super(page);

        this.dealsLink = page.locator("//span[text()='Deals']");
        this.createButton = page.locator("//button[text()='Create']");

        this.title = page.locator("#title");
      
        this.description = page.locator("//label[text()='Description']/following-sibling::textarea");

        this.stageDropdown = page.locator("#stage");

        this.nextTextBox = page.locator("//label[text()='Next Steps']/following-sibling::textarea");

        this.saveButton = page.locator("//button[text()='Save']");

    }


    clickOnDealsLink = async ()=>{
        await this.click(this.dealsLink);
    };

    clickOnCreateButton = async ()=>{
        await this.click(this.createButton);
    };

    enterTitle = async (title)=>{
        await this.fill(this.title, title);
    }

    

    enterDescription = async (description)=>{
        await this.fill(this.description, description);
    }

    selectStageDropdownValue = async (expectedValue) =>{
        
        await this.selectVisibleText(this.stageDropdown, expectedValue);

    }

    enterNext = async (next)=>{
        
        await this.fill(this.nextTextBox, next);
    };

    clickOnSaveButton = async ()=>{
        await this.click(this.saveButton);
    }


}
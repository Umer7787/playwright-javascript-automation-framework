const {epect, expect} = require ('@playwright/test')
const { URLS } = require ('../TestData/Urls')
const { JavaScriptLocator} = require ('../Locators/JavaScriptAlertLocator')

exports.PromptAlertPage = class PromptAlertPage{

    constructor(page){
        this.page = page;
        this.locator = JavaScriptLocator;
    }

    async gotoWebPage(){
        await this.page.goto(URLS.javascriptAlerts)
    }

    async acceptPromptAlert(text){

        this.page.once('dialog', async(dialog)=>{
            await dialog.accept(text);
        });

    await this.page.click(this.locator.jsPromptButton);
    }

    async verifyPromptMessage(text){

        await expect(this.page.locator(this.locator.resultMessage))
        .toHaveText(`You entered: ${text}`);
    }


}
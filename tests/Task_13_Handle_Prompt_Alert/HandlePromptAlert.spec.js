const {test} = require ('@playwright/test')

const {PromptAlertPage} = require ('../../Pages/PromptAlertPage')
const {PromptData} = require('../../TestData/PromptData ')


test ('Verify JavaScript prompt alert accepts user input successfully', async({page})=>{

    const alertPage = new PromptAlertPage(page);

    await alertPage.gotoWebPage()

    await alertPage.acceptPromptAlert(PromptData.promptText)

    await alertPage.verifyPromptMessage(PromptData.promptText)



})
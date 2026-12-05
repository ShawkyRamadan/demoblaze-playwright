import {type Page} from '@playwright/test';

export async function handleDialog(page: Page, action: ()=> Promise<void> ) 
{
    const dialogEventPromise = page.waitForEvent('dialog');

    page.once('dialog', async (dialog) => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    });
    await action();

    const dialog = await dialogEventPromise;
    return dialog.message();
  
};
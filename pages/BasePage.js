class BasePage {
    constructor(page) {
        this.page = page;
    }

    // Navigate to endpoint (uses baseURL from config automatically)
    async goto(endpoint = '/') {
        await this.page.goto(endpoint);
    }

    // Click on element by locator
    async click(locator) {
        await this.page.locator(locator).click();
    }

    // Fill input field by locator
    async fill(locator, text) {
        await this.page.locator(locator).fill(text);
    }

    // Wait methods
    async waitForElement(locator, timeout = 30000) {
        await this.page.locator(locator).waitFor({ 
            state: 'visible', 
            timeout 
        });
    }

    

}

module.exports = BasePage;

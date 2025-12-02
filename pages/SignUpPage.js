const BasePage = require('./BasePage.js');
class SignUpPage extends BasePage {
    constructor(page) {
        super(page);

        // Page endpoint
        this.endpoint = '/auth/sign-up';

        // Section 1: Basic Information (بيانات أساسية)
        this.firstNameInput = 'textbox[name="الاسم الأول*(باللغة العربية)"]';
        this.lastNameInput = 'textbox[name="الاسم الأخير*(باللغة العربية)"]';
        this.emailInput = 'textbox[name="البريد الإلكتروني*"][exact]';
        this.confirmEmailInput = 'textbox[name="تأكيد البريد الإلكتروني*(لا يمكن اللصق)"]';

        // Gender dropdown
        this.genderDropdown = 'combobox >> nth=0'; // First combobox
        this.maleOption = 'option[name="ذكر"]';
        this.femaleOption = 'option[name="أنثى"]';

        // Date of birth
        this.dateButton = 'button[name="Choose date"]';
        this.yearRadio = (year) => `radio[name="${year}"]`;
        this.monthRadio = (month) => `radio[name="${month}"]`;
        this.dayGridcell = (day) => `gridcell[name="${day}"][exact]`;

        // Age range dropdown
        this.ageRangeDropdown = '[id="7"]';
        this.ageRangeOption = (range) => `option[name="${range}"]`;

        // Country of residence
        this.countryDropdown = 'combobox[name="اختر بلد الإقامة"]';
        this.countryOption = (country) => `option[name="${country}"]`;

        // Password fields
        this.passwordInput = 'textbox[name="كلمة المرور*"][exact]';
        this.confirmPasswordInput = 'textbox[name="تأكيد كلمة المرور*(لا يمكن اللصق)"]';

        // Submit button
        this.createAccountButton = 'button[name="إنشاء الحساب"]';

        // Confirmation dialog
        this.confirmButton = 'button[name="نعم"]';

        // Success indicators
        this.learningBoardLink = 'link[name="لوحتي التعليمية"]';
    }

    // Navigate to sign-up page
    async open() {
        await this.goto(this.endpoint);
    }

    // Fill first name (الاسم الأول)
    async fillFirstName(firstName) {
        await this.page.getByRole('textbox', { name: 'الاسم الأول*(باللغة العربية)' }).click();
        await this.page.getByRole('textbox', { name: 'الاسم الأول*(باللغة العربية)' }).fill(firstName);
    }

    // Fill last name (الاسم الأخير)
    async fillLastName(lastName) {
        await this.page.getByRole('textbox', { name: 'الاسم الأخير*(باللغة العربية)' }).fill(lastName);
    }

    // Fill email (البريد الإلكتروني)
    async fillEmail(email) {
        await this.page.getByRole('textbox', { name: 'البريد الإلكتروني*', exact: true }).click();
        await this.page.getByRole('textbox', { name: 'البريد الإلكتروني*', exact: true }).fill(email);
    }

    // Fill confirm email (تأكيد البريد الإلكتروني)
    async fillConfirmEmail(email) {
        await this.page.getByRole('textbox', { name: 'تأكيد البريد الإلكتروني*(لا يمكن اللصق)' }).click();
        await this.page.getByRole('textbox', { name: 'تأكيد البريد الإلكتروني*(لا يمكن اللصق)' }).fill(email);
    }

    // Select gender (الجنس)
    async selectGender(gender) {
        await this.page.getByRole('combobox').first().click();

        if (gender === 'male' || gender === 'ذكر') {
            await this.page.getByRole('option', { name: 'ذكر' }).click();
        } else if (gender === 'female' || gender === 'أنثى') {
            await this.page.getByRole('option', { name: 'أنثى' }).click();
        }
    }

    // Select date of birth (تاريخ الميلاد)
    async selectDateOfBirth(year, month, day) {
        await this.page.getByRole('button', { name: 'Choose date' }).click();
        await this.page.getByRole('radio', { name: year }).click();
        await this.page.getByRole('radio', { name: month }).click();
        await this.page.getByRole('gridcell', { name: day, exact: true }).click();
    }

    // Select age range (الفئة العمرية)
    async selectAgeRange(range) {
        await this.page.locator('[id="7"]').click();
        await this.page.getByRole('option', { name: range }).click();
    }

    // Select country of residence (بلد الإقامة)
    async selectCountry(country) {
        await this.page.getByRole('combobox', { name: 'اختر بلد الإقامة' }).click();
        await this.page.getByRole('option', { name: country }).click();
    }

    // Fill password (كلمة المرور)
    async fillPassword(password) {
        await this.page.getByRole('textbox', { name: 'كلمة المرور*', exact: true }).click();
        await this.page.getByRole('textbox', { name: 'كلمة المرور*', exact: true }).fill(password);
    }

    // Fill confirm password (تأكيد كلمة المرور)
    async fillConfirmPassword(password) {
        await this.page.getByRole('textbox', { name: 'تأكيد كلمة المرور*(لا يمكن اللصق)' }).click();
        await this.page.getByRole('textbox', { name: 'تأكيد كلمة المرور*(لا يمكن اللصق)' }).fill(password);
    }

    // Click create account button
    async clickCreateAccount() {
        await this.page.getByRole('button', { name: 'إنشاء الحساب' }).click();
    }

    // Confirm email dialog
    async confirmEmail() {
        await this.page.getByRole('button', { name: 'نعم' }).click();
    }

    // Complete sign-up - all in one method
    async signUp(userData) {
        await this.fillFirstName(userData.firstName);
        await this.fillLastName(userData.lastName);
        await this.fillEmail(userData.email);
        await this.fillConfirmEmail(userData.email);
        await this.selectGender(userData.gender);
        await this.selectDateOfBirth(userData.year, userData.month, userData.day);
        await this.selectAgeRange(userData.ageRange);
        await this.selectCountry(userData.country);
        await this.fillPassword(userData.password);
        await this.fillConfirmPassword(userData.password);
        await this.clickCreateAccount();
        await this.confirmEmail();
    }

    // Verification methods
    async isLearningBoardVisible() {
        await this.waitForElement(this.learningBoardLink, 30000); // Wait for the learning board link to be visible for 30 seconds

        return await this.page.getByRole('link', { name: 'لوحتي التعليمية' }).isVisible();
    }

    async isOnSignUpPage() {
        return this.page.url().includes('/sign-up');
    }
}

module.exports = SignUpPage;
const { test, expect } = require('@playwright/test');
const Auth = require('../pages/Auth');
const TestDataHelper = require('../utils/testDataHelper');

test.describe('Auth Tests', () => {
    let auth;

    test.beforeEach(async ({ page }) => {
        auth = new Auth(page);
        
    });

    test('User can sign up successfully with valid data', async ({ page }) => {
        
        // Navigate to sign-up page
        await auth.openSignUp();
        
        // Prepare test data
        const userData = {
            firstName: TestDataHelper.getRandomFirstName(),
            lastName: TestDataHelper.getRandomLastName(),
            email: TestDataHelper.generateUniqueEmail(),
            gender: 'male', // or 'ذكر'
            year: '2025',
            month: 'ديسمبر',
            day: '1',
            ageRange: '-30',
            country: 'مصر',
            password: 'test1234'
        };

        // Execute sign-up using single method
        await auth.signUp(userData);

        // Navigate to learning board and verify
        //await page.goto('https://staging.lms.masarat.io/learning-board-overview');
        //expect(await signUpPage.isLearningBoardVisible()).toBeTruthy();
        await expect(page.getByRole('link', { name: 'لوحتي التعليمية' })).toBeVisible();
    });

    test('User can sign in successfully with valid credentials', async ({ page }) => {
        // Navigate to sign-in page
        await auth.openSignIn();
        
        //sign in data
        const email = 'last@teml.net';
        const password = 'test1234';
        await auth.signInCombined(email, password);
        // Verify successful sign-in
        //expect(await auth.isMyProgressBoardVisible()).toBeTruthy();
        await expect(page.getByRole('link', { name: 'لوحة التقدم' })).toBeVisible();
    });
/*  
    test('User can sign up - step by step', async ({ page }) => {
        // Or fill form step by step for better control
        await signUpPage.fillFirstName('احمد');
        await signUpPage.fillLastName('محمد');
        await signUpPage.fillEmail('ahmeds@teml.net');
        await signUpPage.fillConfirmEmail('ahmeds@teml.net');
        await signUpPage.selectGender('ذكر');
        await signUpPage.selectDateOfBirth('2025', 'ديسمبر', '1');
        await signUpPage.selectAgeRange('-30');
        await signUpPage.selectCountry('مصر');
        await signUpPage.fillPassword('test1234');
        await signUpPage.fillConfirmPassword('test1234');
        await signUpPage.clickCreateAccount();
        await signUpPage.confirmEmail();

        // Verify success
        //await page.goto('https://staging.lms.masarat.io/learning-board-overview');
        expect(await signUpPage.isLearningBoardVisible()).toBeTruthy();
    });*/
});


// ============================================
// Test Data File: fixtures/signUpData.json
// ============================================
/*
{
    "validUser1": {
        "firstName": "احمد",
        "lastName": "محمد",
        "email": "ahmed@teml.net",
        "gender": "male",
        "year": "2025",
        "month": "ديسمبر",
        "day": "1",
        "ageRange": "-30",
        "country": "مصر",
        "password": "test1234"
    },
    "validUser2": {
        "firstName": "فاطمة",
        "lastName": "علي",
        "email": "fatima@teml.net",
        "gender": "female",
        "year": "1995",
        "month": "مايو",
        "day": "15",
        "ageRange": "30-40",
        "country": "السعودية",
        "password": "test5678"
    }
}
*/
// ============================================
// Multiple Users Test
// ============================================

/*
test.describe('Multiple Users Sign Up', () => {
    const users = [
        {
            firstName: 'احمد',
            lastName: 'محمد',
            email: 'ahmed1@teml.net',
            gender: 'male',
            year: '2025',
            month: 'ديسمبر',
            day: '1',
            ageRange: '-30',
            country: 'مصر',
            password: 'test1234'
        },
        {
            firstName: 'فاطمة',
            lastName: 'علي',
            email: 'fatima2@teml.net',
            gender: 'female',
            year: '1995',
            month: 'مايو',
            day: '15',
            ageRange: '30-40',
            country: 'السعودية',
            password: 'test5678'
        }
    ];

    users.forEach((userData, index) => {
        test(`Sign up user ${index + 1}: ${userData.firstName}`, async ({ page }) => {
            const signUpPage = new SignUpPage(page);
            await signUpPage.open();
            await signUpPage.signUp(userData);
            
            await page.goto('https://staging.lms.masarat.io/learning-board-overview');
            expect(await signUpPage.isLearningBoardVisible()).toBeTruthy();
        });
    });
})*/
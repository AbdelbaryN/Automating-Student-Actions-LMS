// utils/testDataHelper.js

class TestDataHelper {
    
    // Generate unique email
    static generateUniqueEmail(baseName = 'user') {
        const timestamp = Date.now();
        return `${baseName}${timestamp}@teml.net`;
    }

    // Generate random Arabic first name
    static getRandomFirstName(gender = 'ذكر') {
        const maleNames = ['احمد', 'محمد', 'علي', 'حسن', 'خالد', 'عمر'];
        const femaleNames = ['فاطمة', 'مريم', 'سارة', 'نور', 'ليلى', 'هدى'];
        
        const names = gender === 'ذكر' ? maleNames : femaleNames;
        return names[Math.floor(Math.random() * names.length)];
    }

    // Generate random Arabic last name
    static getRandomLastName() {
        const lastNames = ['محمد', 'احمد', 'علي', 'حسن', 'سالم', 'عبدالله'];
        return lastNames[Math.floor(Math.random() * lastNames.length)];
    }

    // Generate random date of birth
    static getRandomDateOfBirth() {
        const years = ['1985', '1990', '1995', '2000', '2005'];
        const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 
                       'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
        const days = Array.from({ length: 28 }, (_, i) => String(i + 1));
        
        return {
            year: years[Math.floor(Math.random() * years.length)],
            month: months[Math.floor(Math.random() * months.length)],
            day: days[Math.floor(Math.random() * days.length)]
        };
    }

    // Get random age range
    static getRandomAgeRange() {
        const ranges = ['-30', '30-40', '40-50', '50+'];
        return ranges[Math.floor(Math.random() * ranges.length)];
    }

    // Get random country
    static getRandomCountry() {
        const countries = ['مصر', 'السعودية', 'الإمارات', 'الكويت', 'الأردن', 'لبنان'];
        return countries[Math.floor(Math.random() * countries.length)];
    }

    // Generate complete random user data
    static generateRandomUser(gender = 'male') {
        const dob = this.getRandomDateOfBirth();
        
        return {
            firstName: this.getRandomFirstName(gender),
            lastName: this.getRandomLastName(),
            email: this.generateUniqueEmail(),
            gender: gender,
            year: dob.year,
            month: dob.month,
            day: dob.day,
            ageRange: this.getRandomAgeRange(),
            country: this.getRandomCountry(),
            password: 'Test@1234'
        };
    }

    // Generate user with specific email
    static generateUserWithEmail(email, gender = 'male') {
        const dob = this.getRandomDateOfBirth();
        
        return {
            firstName: this.getRandomFirstName(gender),
            lastName: this.getRandomLastName(),
            email: email,
            gender: gender,
            year: dob.year,
            month: dob.month,
            day: dob.day,
            ageRange: this.getRandomAgeRange(),
            country: this.getRandomCountry(),
            password: 'Test@1234'
        };
    }

    // Predefined valid user template
    static getValidUser() {
        return {
            firstName: 'احمد',
            lastName: 'محمد',
            email: this.generateUniqueEmail('ahmed'),
            gender: 'male',
            year: '1995',
            month: 'يناير',
            day: '15',
            ageRange: '30-40',
            country: 'مصر',
            password: 'Test@1234'
        };
    }
}

module.exports = TestDataHelper;


// ============================================
// Usage Examples:
// ============================================

/*
// In your test file:
const TestDataHelper = require('../utils/testDataHelper');

test('Sign up with random user', async ({ page }) => {
    const signUpPage = new SignUpPage(page);
    await signUpPage.open();
    
    // Generate random user
    const randomUser = TestDataHelper.generateRandomUser('male');
    await signUpPage.signUp(randomUser);
});

test('Sign up with valid predefined user', async ({ page }) => {
    const signUpPage = new SignUpPage(page);
    await signUpPage.open();
    
    // Use valid user template with unique email
    const validUser = TestDataHelper.getValidUser();
    await signUpPage.signUp(validUser);
});

test('Sign up with specific email', async ({ page }) => {
    const signUpPage = new SignUpPage(page);
    await signUpPage.open();
    
    // Generate user with specific email
    const user = TestDataHelper.generateUserWithEmail('custom@teml.net', 'female');
    await signUpPage.signUp(user);
});
*/
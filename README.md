A React component library built with TypeScript, featuring accessible and customizable UI components.

🚀 Getting Started
Prerequisites
Node.js 16+

npm or yarn

Installation
Clone the repository

bash
git clone <your-repo-url>
cd storybook
Install dependencies

bash
npm install
Install testing dependencies

bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest ts-jest jest-environment-jsdom identity-obj-proxy @types/jest
Development
Start the development server:

bash
npm run dev
Run tests:

bash
npm test
Run tests in watch mode:

bash
npm run test:watch
Build the project:

bash
npm run build
🧪 Testing Setup
Jest Configuration
The project uses ts-jest for TypeScript testing with CSS mocking.

CSS Handling
CSS imports are mocked using identity-obj-proxy.

📁 Project Structure
text
src/
  components/
    InputField/
      InputField.tsx
      InputField.types.ts
      InputField.test.tsx
    DataTable/
      DataTable.tsx
      DataTable.types.ts
      DataTable.test.tsx
  index.css
  main.tsx
🎨 Available Components
InputField
Customizable input field with multiple variants, sizes, loading state, and validation.

DataTable
Responsive data table with sortable columns, selectable rows, and loading states.

🔧 Component Development
Creating a New Component
Create component directory

Create component files (.tsx, .types.ts, .test.tsx)

Follow existing patterns

🛠️ Troubleshooting
Common Issues
CSS import errors:

bash
npm install --save-dev identity-obj-proxy
Jest cache issues:

bash
npx jest --clearCache
📝 Scripts
npm run dev - Development server

npm run build - Production build

npm run test - Run tests

npm run test:watch - Tests in watch mode

npm run test:coverage - Tests with coverage
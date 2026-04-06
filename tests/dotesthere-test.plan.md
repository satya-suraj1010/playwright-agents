# DoTestHere.com Test Plan

## Application Overview

DoTestHere.com is a free automation testing practice hub offering 35+ web elements, 10+ API endpoints, and various testing scenarios. The website provides a comprehensive playground for testing Selenium, Playwright, and API automation skills. It includes multiple interactive elements, forms, data tables, dynamic content, file operations, and special features like drag & drop, context menus, and JavaScript alerts. The website features a clean navigation structure with sidebar menu, code viewers for automation examples, and sections for Web Elements, API Testing, and Manual Testing Lab.

## Test Scenarios

### 1. Navigation and Page Load

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify site loads and main layout is visible

**File:** `tests/navigation/page-load.spec.ts`

**Steps:**
  1. Navigate to https://dotesthere.com/
    - expect: Page title should be 'DoTestHere.com - Free Automation Testing Practice Hub | Selenium, Playwright, API Testing'
    - expect: Main heading should display 'Automation Testing Practice Hub'
    - expect: Navigation menu should be visible in header
  2. Verify the page displays the main statistics
    - expect: Should show '35+' web elements
    - expect: Should show '10+' API endpoints
    - expect: Should show '100%' free to use
  3. Check sidebar navigation is visible
    - expect: Sidebar should contain 'All Web Elements' link
    - expect: Should list 'A/B Testing', 'Add/Remove Elements', 'Checkboxes', 'Dropdown', and other test elements
    - expect: All navigation links should be clickable

#### 1.2. Navigate to Web Elements section

**File:** `tests/navigation/navigate-to-sections.spec.ts`

**Steps:**
  1. Click on 'Web Elements' link in main navigation
    - expect: Page should scroll to Web Elements Playground section
    - expect: Should display heading 'Web Elements Playground'
    - expect: Multiple test element cards should be visible
  2. Click on 'API Testing' link in main navigation
    - expect: Should navigate to /api-testing page
    - expect: Page should display API testing content
  3. Click on 'Manual Testing Lab' link
    - expect: Should navigate to /manual-testing-lab page

### 2. Form and Input Elements

**Seed:** `tests/seed.spec.ts`

#### 2.1. Form Authentication - Valid Credentials

**File:** `tests/forms/form-authentication.spec.ts`

**Steps:**
  1. Scroll to 'Form Authentication' section
    - expect: Section title 'Form Authentication' should be visible
  2. Enter username 'ankur' in the username field
    - expect: Username field should accept text input
  3. Enter password 'automation' in the password field
    - expect: Password field should accept text input
  4. Click the 'Login' button
    - expect: Login should be successful
    - expect: Success or confirmation message should appear

#### 2.2. Form Authentication - Invalid Credentials

**File:** `tests/forms/form-authentication-invalid.spec.ts`

**Steps:**
  1. Scroll to 'Form Authentication' section
    - expect: Form should be visible
  2. Enter invalid username 'testuser' and password 'wrongpass'
    - expect: Fields should accept input
  3. Click the 'Login' button
    - expect: Should show error message
    - expect: Login should fail gracefully

#### 2.3. Dropdown Selection

**File:** `tests/forms/dropdown-selection.spec.ts`

**Steps:**
  1. Scroll to 'Dropdown' section
    - expect: Dropdown element should be visible with default text 'Please select an option'
  2. Click on dropdown to open options
    - expect: Dropdown should expand and show available options
    - expect: Should display 'Option 1' and 'Option 2'
  3. Select 'Option 1'
    - expect: Dropdown should display 'Option 1' as selected value
  4. Click dropdown again and select 'Option 2'
    - expect: Dropdown should display 'Option 2' as selected value

### 3. Checkbox and Toggle Elements

**Seed:** `tests/seed.spec.ts`

#### 3.1. Checkbox Interaction

**File:** `tests/inputs/checkbox-interaction.spec.ts`

**Steps:**
  1. Scroll to 'Checkboxes' section
    - expect: Should display 'Checkbox 1' and 'Checkbox 2 (checked)'
    - expect: Checkbox 1 should be unchecked
    - expect: Checkbox 2 should be checked
  2. Click on unchecked 'Checkbox 1'
    - expect: Checkbox 1 should become checked
  3. Click on checked 'Checkbox 2'
    - expect: Checkbox 2 should become unchecked
  4. Click on checked 'Checkbox 1'
    - expect: Checkbox 1 should become unchecked

#### 3.2. Dynamic Controls - Toggle Elements

**File:** `tests/inputs/dynamic-controls.spec.ts`

**Steps:**
  1. Scroll to 'Dynamic Controls' section
    - expect: Should display a checkbox with text 'A checkbox'
    - expect: Should display a 'Remove' button
    - expect: Should display a disabled input field
    - expect: Should display an 'Enable' button
  2. Click the 'Remove' button
    - expect: Checkbox should be removed from the page
  3. Click the 'Enable' button
    - expect: Input field should become enabled
    - expect: Button text should change to 'Disable'
  4. Click the 'Disable' button
    - expect: Input field should become disabled again
    - expect: Button text should change back to 'Enable'

### 4. Interactive Elements - Drag, Drop, and Hover

**Seed:** `tests/seed.spec.ts`

#### 4.1. Drag and Drop Functionality

**File:** `tests/interactive/drag-and-drop.spec.ts`

**Steps:**
  1. Scroll to 'Drag & Drop' section
    - expect: Should display two draggable columns labeled 'A' and 'B'
    - expect: Should display 'Test Drag & Drop' and 'Reinitialize' buttons
    - expect: Status should show 'Ready'
  2. Drag column 'A' to the position of column 'B'
    - expect: Columns should be swapped
    - expect: Visual order should change
  3. Click 'Reinitialize' button
    - expect: Columns should return to original positions 'A' and 'B'
  4. Click 'Test Drag & Drop' button
    - expect: Test should validate drag and drop functionality

#### 4.2. Hover Effects on User Images

**File:** `tests/interactive/hover-effects.spec.ts`

**Steps:**
  1. Scroll to 'Hovers' section
    - expect: Should display at least two user images with captions 'name: user1' and 'name: user2'
  2. Hover over the first user image
    - expect: Hidden content should appear on hover
    - expect: 'View profile' link should become visible
  3. Hover over the second user image
    - expect: 'View profile' link should appear for user2
  4. Click 'View profile' link
    - expect: Navigation should occur or profile should display

#### 4.3. Context Menu Right-Click Interaction

**File:** `tests/interactive/context-menu.spec.ts`

**Steps:**
  1. Scroll to 'Context Menu' section
    - expect: Instructions 'Right-click in this box' should be visible
  2. Right-click in the context menu box
    - expect: Browser context menu or custom menu should appear

### 5. Dynamic and Changing Content

**Seed:** `tests/seed.spec.ts`

#### 5.1. A/B Testing Version Switch

**File:** `tests/dynamic/a-b-testing.spec.ts`

**Steps:**
  1. Scroll to 'A/B Testing' section
    - expect: Should display heading 'Version A: Original Content'
    - expect: Text should show 'This is the original version of the content.'
    - expect: Should have a 'Switch Version' button
  2. Click 'Switch Version' button
    - expect: Content should change to Version B
    - expect: Heading should update to show different version
  3. Click 'Switch Version' button again
    - expect: Should switch back to original version

#### 5.2. Dynamic Content Refresh

**File:** `tests/dynamic/dynamic-content.spec.ts`

**Steps:**
  1. Scroll to 'Dynamic Content' section
    - expect: Should display an image labeled 'Dynamic Image'
    - expect: Should display text 'Dynamic content that changes on refresh.'
    - expect: Should have 'Refresh Content' button
  2. Note the current content displayed
    - expect: Content should be captured for comparison
  3. Click 'Refresh Content' button
    - expect: Image or content should change
  4. Click 'Refresh Content' again
    - expect: Content should change again, confirming dynamic behavior

#### 5.3. Dynamic Loading with Wait

**File:** `tests/dynamic/dynamic-loading.spec.ts`

**Steps:**
  1. Scroll to 'Dynamic Loading' section
    - expect: Should display 'Start Loading' button
  2. Click 'Start Loading' button
    - expect: Loading indicator should appear
    - expect: After loading completes, content should be displayed

#### 5.4. Disappearing Elements

**File:** `tests/dynamic/disappearing-elements.spec.ts`

**Steps:**
  1. Scroll to 'Disappearing Elements' section
    - expect: Should display menu links: Home, About, Contact Us, Portfolio
    - expect: Should have 'Refresh Menu' button
  2. Click 'Refresh Menu' button
    - expect: Menu items may appear or disappear randomly
    - expect: One or more links may not be visible
  3. Refresh the menu multiple times
    - expect: Different menu items should disappear each time

### 6. Tables and Data Management

**Seed:** `tests/seed.spec.ts`

#### 6.1. Challenging DOM - Table Operations

**File:** `tests/tables/challenging-dom.spec.ts`

**Steps:**
  1. Scroll to 'Challenging DOM' section
    - expect: Should display 3 buttons (Button 1, 2, 3)
    - expect: Should display a data table with columns: First Name, Last Name, Email, Action
  2. Verify table data is displayed
    - expect: Table should show multiple rows with data like 'Iuvaret0', 'Apeirian0', 'Adipisci0'
  3. Click 'Edit' button on first row
    - expect: Edit action should trigger or modal should open
  4. Click 'Delete' button on second row
    - expect: Delete action should trigger
    - expect: Row may be removed or confirmation shown

#### 6.2. Sortable Data Tables

**File:** `tests/tables/sortable-data-tables.spec.ts`

**Steps:**
  1. Scroll to 'Sortable Data Tables' section
    - expect: Table should display with sortable column headers marked with '↕'
    - expect: Columns: Last Name, First Name, Email, Due
  2. Click on 'Last Name ↕' column header
    - expect: Table data should sort by Last Name
    - expect: Sort direction indicator should change
  3. Click 'Last Name' header again
    - expect: Sort order should reverse
  4. Click on 'Due ↕' column header
    - expect: Table should sort by Due amount

### 7. JavaScript and Alerts

**Seed:** `tests/seed.spec.ts`

#### 7.1. JavaScript Alert Handling

**File:** `tests/js-interactions/js-alerts.spec.ts`

**Steps:**
  1. Scroll to 'JavaScript Alerts' section
    - expect: Should display three buttons: 'Click for JS Alert', 'Click for JS Confirm', 'Click for JS Prompt'
  2. Click 'Click for JS Alert' button
    - expect: JavaScript alert dialog should appear
    - expect: Alert should contain a message
  3. Accept the alert
    - expect: Alert should close
    - expect: Page should remain stable
  4. Click 'Click for JS Confirm' button
    - expect: Confirm dialog should appear
  5. Click OK on the confirm dialog
    - expect: Dialog should close
    - expect: Confirm action result should be captured
  6. Click 'Click for JS Confirm' button again
    - expect: Confirm dialog should appear again
  7. Click Cancel on the confirm dialog
    - expect: Dialog should close without confirming
  8. Click 'Click for JS Prompt' button
    - expect: Prompt dialog should appear with input field
  9. Enter text in prompt dialog and accept
    - expect: Input should be accepted
    - expect: Dialog should close

#### 7.2. Key Press Detection

**File:** `tests/js-interactions/key-presses.spec.ts`

**Steps:**
  1. Scroll to 'Key Presses' section
    - expect: Should display input field with placeholder 'Type keys here...'
    - expect: Should display 'You entered:' text
  2. Click in the input field and type 'a'
    - expect: Input should display the character
    - expect: 'You entered:' section should update
  3. Press 'Enter' key
    - expect: Page should respond to Enter key
  4. Type multiple characters and special keys
    - expect: All key presses should be registered and displayed

### 8. File Operations

**Seed:** `tests/seed.spec.ts`

#### 8.1. File Download Functionality

**File:** `tests/file-operations/file-download.spec.ts`

**Steps:**
  1. Scroll to 'File Download' section
    - expect: Should display 'Download sample.txt' link
    - expect: Should display 'Download sample.pdf' link
  2. Click 'Download sample.txt' link
    - expect: File download should be initiated
    - expect: Browser should download a .txt file
  3. Click 'Download sample.pdf' link
    - expect: File download should be initiated
    - expect: Browser should download a .pdf file

#### 8.2. File Upload Functionality

**File:** `tests/file-operations/file-upload.spec.ts`

**Steps:**
  1. Scroll to 'File Upload' section
    - expect: Should display 'Choose File' button
    - expect: Should display 'Upload' button
  2. Click 'Choose File' button
    - expect: File chooser dialog should open
  3. Select a file from the system
    - expect: File should be selected for upload
    - expect: File name may be displayed
  4. Click 'Upload' button
    - expect: File upload should be processed
    - expect: Confirmation or success message may appear

### 9. Page Elements and UI Components

**Seed:** `tests/seed.spec.ts`

#### 9.1. Broken Images Detection

**File:** `tests/ui-elements/broken-images.spec.ts`

**Steps:**
  1. Scroll to 'Broken Images' section
    - expect: Should display three images labeled 'Valid Image', 'Broken Image', 'Another Broken'
    - expect: First image should load properly with green border
    - expect: Second and third images should show as broken with red borders
  2. Verify all images are present in DOM
    - expect: All image elements should exist on page
  3. Check image loading status
    - expect: First image should have loaded successfully
    - expect: Other images should show as broken

#### 9.2. Add/Remove Elements Interaction

**File:** `tests/ui-elements/add-remove-elements.spec.ts`

**Steps:**
  1. Scroll to 'Add/Remove Elements' section
    - expect: Should display 'Add Element' button
  2. Click 'Add Element' button
    - expect: A new element should be added to the page
  3. Click 'Add Element' button multiple times
    - expect: Multiple elements should be added
    - expect: Remove buttons should appear for each element
  4. Click a 'Remove' button
    - expect: The corresponding element should be removed

#### 9.3. Horizontal Slider Interaction

**File:** `tests/ui-elements/horizontal-slider.spec.ts`

**Steps:**
  1. Scroll to 'Horizontal Slider' section
    - expect: Should display a slider control
    - expect: Should display current value '0'
  2. Drag slider to the right
    - expect: Slider value should increase
    - expect: Display value should update
  3. Drag slider to the left
    - expect: Slider value should decrease
    - expect: Display value should update
  4. Drag slider to maximum value
    - expect: Value should reach maximum expected value

### 10. Frames and Special Elements

**Seed:** `tests/seed.spec.ts`

#### 10.1. Frames Content Interaction

**File:** `tests/special-elements/frames.spec.ts`

**Steps:**
  1. Scroll to 'Frames' section
    - expect: Should display 'Frame 1' and 'Frame 2' sections
  2. Switch to Frame 1
    - expect: Frame 1 should display heading 'Frame 1'
    - expect: Should display text 'This is frame 1 content'
  3. Verify content is inside iframe
    - expect: Content should be isolated in iframe
  4. Switch to Frame 2
    - expect: Frame 2 should display heading 'Frame 2'
    - expect: Should display text 'This is frame 2 content'

#### 10.2. Shadow DOM Interaction

**File:** `tests/special-elements/shadow-dom.spec.ts`

**Steps:**
  1. Scroll to 'Shadow DOM' section
    - expect: Should display 'Create Shadow DOM' button
  2. Click 'Create Shadow DOM' button
    - expect: Shadow DOM content should be created
    - expect: Text 'Click to create shadow DOM content' should appear

#### 10.3. WYSIWYG Editor

**File:** `tests/special-elements/wysiwyg-editor.spec.ts`

**Steps:**
  1. Scroll to 'WYSIWYG Editor' section
    - expect: Should display editor with formatting buttons (B, I, U)
    - expect: Should have text area with placeholder 'Type your text here...'
  2. Type text in the editor
    - expect: Text should appear in editor
  3. Select text and click Bold button
    - expect: Text should become bold
  4. Select text and click Italic button
    - expect: Text should become italic
  5. Select text and click Underline button
    - expect: Text should become underlined

### 11. Authentication and Special Cases

**Seed:** `tests/seed.spec.ts`

#### 11.1. Basic Auth Access

**File:** `tests/auth/basic-auth.spec.ts`

**Steps:**
  1. Scroll to 'Basic Auth (admin/admin)' section
    - expect: Section should display with note about admin/admin credentials
    - expect: Should have 'Test Basic Auth' button
  2. Click 'Test Basic Auth' button
    - expect: Should trigger basic authentication
    - expect: May redirect to authenticated page or show status

#### 11.2. Multiple Windows Handling

**File:** `tests/auth/multiple-windows.spec.ts`

**Steps:**
  1. Scroll to 'Multiple Windows' section
    - expect: Should display 'Click Here' link
  2. Click 'Click Here' link
    - expect: New window or tab should open
    - expect: Original window should remain open
  3. Switch between windows
    - expect: Should be able to switch between multiple windows/tabs

### 12. Navigation Features

**Seed:** `tests/seed.spec.ts`

#### 12.1. Sidebar Navigation Menu

**File:** `tests/navigation/sidebar-menu.spec.ts`

**Steps:**
  1. Verify sidebar menu is visible on left side
    - expect: Sidebar should display all test element links
  2. Click on 'A/B Testing' link in sidebar
    - expect: Page should scroll to A/B Testing section
  3. Click on 'Checkboxes' link in sidebar
    - expect: Page should scroll to Checkboxes section
  4. Click on 'Drag & Drop' link in sidebar
    - expect: Page should scroll to Drag & Drop section
  5. Verify all sidebar links navigate to correct sections
    - expect: Each link should scroll to its corresponding section

#### 12.2. Header Navigation Links

**File:** `tests/navigation/header-nav.spec.ts`

**Steps:**
  1. Verify header navigation bar is visible
    - expect: Header should display navigation links: Web Elements, API Testing, Manual Testing Lab, UI Action Recorder
  2. Click on the site logo 'DoTestHere.com'
    - expect: Should navigate to home page or refresh current page
  3. Click 'automation mentors' link
    - expect: Should navigate to author page or relevant link

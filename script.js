

            tailwind.config = { darkMode: 'class' };

    

            document.addEventListener('DOMContentLoaded', () => {

                const getEl = (id) => document.getElementById(id);

                const querySel = (selector) => document.querySelector(selector);

                const querySelAll = (selector) => document.querySelectorAll(selector);

    

                // --- Global Elements ---

                const mainTitle = getEl('main-title');

                const themeToggle = getEl('theme-toggle');

                const themeIconLight = getEl('theme-icon-light');

                const themeIconDark = getEl('theme-icon-dark');

                const globalSearchInputContainer = querySel('header > div.relative'); // Select the div containing the global search input

                const searchInput = getEl('search-input'); // Global search for Todo App and Form Admin

                const profilePictureIcon = getEl('profile-picture-icon');

    

                // --- Authentication Elements ---

                const authSection = getEl('auth-section');

                const authTitle = getEl('auth-title');

                const authMessage = getEl('auth-message');

                const loginForm = getEl('login-form');

                const loginUsernameInput = getEl('login-username');

                const loginPasswordInput = getEl('login-password');

                const showSignupBtn = getEl('show-signup-btn');

                const signupForm = getEl('signup-form');

                const signupUsernameInput = getEl('signup-username');

                const signupPasswordInput = getEl('signup-password');

                const showLoginBtn = getEl('show-login-btn');

                const twofaSection = getEl('twofa-section');

                const qrcodeContainer = getEl('qrcode-container');

                const twofaTokenInput = getEl('twofa-token');

                const verifyTwofaBtn = getEl('verify-twofa-btn');

                const logoutBtn = getEl('logout-btn');

    

                // --- Module Sections ---

                const todoAppSection = getEl('todo-app-section');

                const formAppSection = getEl('form-app-section');

                const formAdminSection = getEl('form-admin-section');

                const settingsSection = getEl('settings-section');

                const progressBarSection = getEl('progress-bar-section');

    

                // --- Side Menu Buttons ---

                const sideMenu = getEl('side-menu');

                const menuToggleBtn = getEl('menu-toggle-btn');

                const mainContentArea = getEl('main-content-area');

                const menuTodoApp = getEl('menu-todo-app');

                const menuFormApp = getEl('menu-form-app');

                const menuFormAdmin = getEl('menu-form-admin');

                const menuSettings = getEl('menu-settings');

                const menuProgressBar = getEl('menu-progress-bar');

    

                // --- Todo App Elements ---

                const taskList = getEl('task-list');

                const taskInput = getEl('task-input');

                const addTaskForm = getEl('add-task-form');

                const validationWarning = getEl('validation-warning');

                const prioritySelector = getEl('priority-selector');

                const filterButtons = querySelAll('.filter-btn');

    

                // --- Form App Elements ---

                const multiStepForm = getEl('multi-step-form');

                const formSlides = querySelAll('#multi-step-form .form-slide');

                let currentSlide = 0;

    

                // Slide 1 elements

                const formName = getEl('form-name');

                const formPhone = getEl('form-phone');

                const formEmail = getEl('form-email');

                const formAddress = getEl('form-address');

                const formNext1 = getEl('form-next-1');

    

                // Slide 2 elements

                const formBooks = getEl('form-books');

                const formDriving = getEl('form-driving');

                const formVisit = getEl('form-visit');

                const formMovies = getEl('form-movies');

                const formTvSeries = getEl('form-tvseries');

                const formPrev2 = getEl('form-prev-2');

                const formNext2 = getEl('form-next-2');

    

                // Slide 3 elements

                const formMedicalCondition = getEl('form-medical-condition');

                const medicalAllergies = getEl('medical-allergies');

                const medicalChronic = getEl('medical-chronic');

                const medicalMedication = getEl('medical-medication');

                const formPrev3 = getEl('form-prev-3');

                const formSubmit = getEl('form-submit');

    

                // --- Form App Admin Elements ---

                const formSubmissionsList = getEl('form-submissions-list');

    

                // --- Settings Elements ---

                const encryptionKeyInput = getEl('encryption-key-input');

                const setEncryptionKeyBtn = getEl('set-encryption-key-btn');

                const clearEncryptionKeyBtn = getEl('clear-encryption-key-btn');

                const encryptionStatus = getEl('encryption-status');

                const profilePictureUpload = getEl('profile-picture-upload');

                const settingsProfilePicturePreview = getEl('settings-profile-picture-preview');

                const saveProfilePictureBtn = getEl('save-profile-picture-btn');

                const removeProfilePictureBtn = getEl('remove-profile-picture-btn');

                const reset2faBtn = getEl('reset-2fa-btn');

                const twofaToggle = getEl('2fa-toggle');

    

                // --- 2FA Reset Modal Elements ---

                const twofaResetModal = getEl('2fa-reset-modal');

                const twofaResetQrcodeContainer = getEl('2fa-reset-qrcode-container');

                const twofaResetDoneBtn = getEl('2fa-reset-done-btn');

    

                // --- Progress Bar Manager ---
                const createProgressBarManager = () => {
                    let animationIntervals = [];

                    const generateRandomSteps = () => {
                        const uniqueSteps = new Set();
                        while (uniqueSteps.size < 9) {
                            uniqueSteps.add(Math.floor(Math.random() * 99) + 1);
                        }
                        const finalSteps = Array.from(uniqueSteps);
                        finalSteps.sort((a, b) => a - b);
                        finalSteps.unshift(0);
                        finalSteps.push(100);
                        return finalSteps.filter((v, i, a) => a.indexOf(v) === i);
                    };

                    const getColorByPercentage = (percent) => {
                        const r = Math.min(255, (100 - percent) * 2 * 2.55);
                        const g = Math.min(255, percent * 2 * 2.55);
                        return `rgb(${Math.floor(r)}, ${Math.floor(g)}, 0)`;
                    };

                    const startAnimation = (fillEl, displayEl, messageEl) => {
                        let stepIndex = 0;
                        const steps = generateRandomSteps();
                        console.log(`New animation sequence for ${fillEl.id}:`, steps);

                        const nextStep = () => {
                            if (stepIndex >= steps.length) {
                                const restartTimeout = setTimeout(() => {
                                    fillEl.style.width = '0%';
                                    displayEl.textContent = '0%';
                                    fillEl.style.backgroundColor = '#4f46e5';
                                    if(messageEl) messageEl.textContent = "Sequence complete. Restarting...";
                                    
                                    const restartAnimationTimeout = setTimeout(() => startAnimation(fillEl, displayEl, messageEl), 1000);
                                    animationIntervals.push(restartAnimationTimeout);
                                }, 500);
                                animationIntervals.push(restartTimeout);
                                return;
                            }

                            const targetPercent = steps[stepIndex];
                            const delay = (stepIndex < steps.length - 1) ? Math.random() * 1500 + 500 : 500;

                            fillEl.style.width = targetPercent + '%';
                            fillEl.style.backgroundColor = getColorByPercentage(targetPercent);
                            displayEl.textContent = targetPercent + '%';
                            if(messageEl) messageEl.textContent = '';

                            stepIndex++;
                            const nextStepTimeout = setTimeout(nextStep, delay);
                            animationIntervals.push(nextStepTimeout);
                        };

                        nextStep();
                    };

                    const startFailedAnimation = (fillEl, displayEl, messageEl) => {
                        const generateFailedSteps = () => {
                            const uniqueSteps = new Set();
                            while (uniqueSteps.size < 8) { // 8 random steps
                                uniqueSteps.add(Math.floor(Math.random() * 89) + 1); // between 1 and 89
                            }
                            const finalSteps = Array.from(uniqueSteps);
                            finalSteps.sort((a, b) => a - b);
                            finalSteps.unshift(0);
                            finalSteps.push(90); // Always ends at 90
                            return finalSteps;
                        };

                        let stepIndex = 0;
                        const steps = generateFailedSteps();
                        console.log(`New FAILED animation sequence for ${fillEl.id}:`, steps);

                        const nextStep = () => {
                            if (stepIndex >= steps.length) {
                                // --- Failure Sequence ---
                                const container = fillEl.closest('.progressbar-main-container');
                                
                                // 1. Turn red and show "oops failed"
                                fillEl.style.backgroundColor = 'rgb(220, 38, 38)';
                                if (messageEl) messageEl.textContent = "oops failed";
                                displayEl.classList.add('text-red-500');

                                // 2. Shake animation
                                if (container) container.classList.add('shake-animation');

                                // 3. After shake, drop to 0
                                setTimeout(() => {
                                    if (container) container.classList.remove('shake-animation');
                                    displayEl.classList.remove('text-red-500');
                                    fillEl.style.transition = 'width 1s ease-in-out, background-color 0.5s'; // Slow down the drop
                                    fillEl.style.width = '0%';
                                    displayEl.textContent = '0%';
                                    if (messageEl) messageEl.textContent = "Retrying...";

                                    // 4. Restart
                                    const restartTimeout = setTimeout(() => {
                                        fillEl.style.transition = 'width var(--transition-speed) ease-in-out, background-color var(--transition-speed) ease-in-out'; // Reset transition
                                        startFailedAnimation(fillEl, displayEl, messageEl);
                                    }, 2000);
                                    animationIntervals.push(restartTimeout);
                                }, 500); // Duration of shake animation
                                return;
                            }

                            const targetPercent = steps[stepIndex];
                            const delay = (stepIndex < steps.length - 1) ? Math.random() * 600 + 150 : 400; // Faster steps

                            fillEl.style.width = targetPercent + '%';
                            fillEl.style.backgroundColor = getColorByPercentage(targetPercent);
                            displayEl.textContent = targetPercent + '%';
                            if (messageEl) messageEl.textContent = 'In progress...';

                            stepIndex++;
                            const nextStepTimeout = setTimeout(nextStep, delay);
                            animationIntervals.push(nextStepTimeout);
                        };

                        nextStep();
                    };

                    const stopAll = () => {
                        animationIntervals.forEach(clearInterval);
                        animationIntervals.forEach(clearTimeout);
                        animationIntervals = [];
                    };

                    return { startAnimation, startFailedAnimation, stopAll };
                };



                const progressBarManager = createProgressBarManager();

    

                // --- Edit Form Modal Elements ---

                const editFormModal = getEl('edit-form-modal');

                const editMultiStepForm = getEl('edit-form-modal'); // Corrected to reference the modal itself

                const editFormSlides = querySelAll('#edit-form-modal .form-slide'); // Corrected to query within the modal

                let currentEditSlide = 0;

                let editingSubmissionId = null; // To keep track of which submission is being edited

    

                // Edit Slide 1 elements

                const editFormName = getEl('edit-form-name');

                const editFormPhone = getEl('edit-form-phone');

                const editFormEmail = getEl('edit-form-email');

                const editFormAddress = getEl('edit-form-address');

                const editFormNext1 = getEl('edit-form-next-1');

    

                // Edit Slide 2 elements

                const editFormBooks = getEl('edit-form-books');

                const editFormDriving = getEl('edit-form-driving');

                const editFormVisit = getEl('edit-form-visit');

                const editFormMovies = getEl('edit-form-movies');

                const editFormTvSeries = getEl('edit-form-tvseries');

                const editFormPrev2 = getEl('edit-form-prev-2');

                const editFormNext2 = getEl('edit-form-next-2');

    

                // Edit Slide 3 elements

                const editFormMedicalCondition = getEl('edit-form-medical-condition');

                const editMedicalAllergies = getEl('edit-medical-allergies');

                const editMedicalChronic = getEl('edit-medical-chronic');

                const editMedicalMedication = getEl('edit-medical-medication');

                const editFormPrev3 = getEl('edit-form-prev-3');

                const editFormSave = getEl('edit-form-save');

                const editFormCancel = getEl('edit-form-cancel');

    

                // --- Global State ---

                const noteColorClasses = ['note-yellow', 'note-pink', 'note-blue', 'note-green', 'note-purple'];

                let tasks = JSON.parse(localStorage.getItem('sticky-tasks-v5')) || [];

                let currentPriority = 'medium';

                let currentFilter = 'all';

                let encryptionKey = localStorage.getItem('form-encryption-key') || '';

                let formSubmissions = []; // Will be loaded/decrypted based on key

                let profilePictureDataURL = localStorage.getItem('profile-picture') || '';

                let loggedInUser = localStorage.getItem('loggedInUser'); // Store logged in username

                let tempLoginUsername = '';

                let tempLoginPassword = '';

    

                const API_BASE_URL = 'http://localhost:3000';

    

                // --- Authentication Functions ---

                const showAuthSection = (formType = 'login') => {

                    authSection.classList.remove('hidden');

                    sideMenu.classList.add('hidden');

                    mainContentArea.classList.add('hidden');

    

                    loginForm.classList.add('hidden');

                    signupForm.classList.add('hidden');

                    twofaSection.classList.add('hidden');

                    authMessage.textContent = '';

    

                    if (formType === 'login') {

                        authTitle.textContent = 'Login';

                        loginForm.classList.remove('hidden');

                    } else if (formType === 'signup') {

                        authTitle.textContent = 'Sign Up';

                        signupForm.classList.remove('hidden');

                    }

                    else if (formType === '2fa') {

                        authTitle.textContent = '2FA Verification';

                        twofaSection.classList.remove('hidden');

                    }

                };

    

                const showMainApp = () => {

                    authSection.classList.add('hidden');

                    sideMenu.classList.remove('hidden');

                    mainContentArea.classList.remove('hidden');

                    showModule('todo-app-section'); // Default to Todo App after login

                };

    

                const loginUser = async (username, password, twofa_token = '') => {
                    authMessage.textContent = '';
                    try {
                        const response = await fetch(`${API_BASE_URL}/login`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ username, password, twofa_token })
                        });
                        const data = await response.json();
    
                        if (response.ok) {
                            localStorage.setItem('loggedInUser', username);
                            loggedInUser = username;
                            showMainApp();
                        } else if (response.status === 403 && data.locked) {
                            alert(`${data.message}\nAccount will unlock at: ${data.unlockTime}`);
                            authMessage.textContent = data.message;
                        } else if (response.status === 403 && data.message === '2FA setup not complete.') {
                            authMessage.textContent = 'Your 2FA setup is not complete. Please verify to continue.';
                            await setup2FA(username); // Re-trigger the 2FA setup
                        } else if (response.status === 403 && data.message === '2FA token required.') {
                            authMessage.textContent = '2FA token required.';
                            tempLoginUsername = username;
                            tempLoginPassword = password;
                            qrcodeContainer.style.display = 'none'; // Hide QR code
                            showAuthSection('2fa');
                        } else {
                            authMessage.textContent = data.message || 'Login failed.';
                        }
                    } catch (error) {
                        console.error('Login error:', error);
                        authMessage.textContent = 'Network error or server unavailable.';
                    }
                };

    

                const signupUser = async (username, password) => {

                    authMessage.textContent = '';

                    try {

                        const response = await fetch(`${API_BASE_URL}/signup`, {

                            method: 'POST',

                            headers: { 'Content-Type': 'application/json' },

                            body: JSON.stringify({ username, password })

                        });

                        const data = await response.json();

    

                        if (response.ok) {

                            authMessage.textContent = data.message;

                            // Proceed to 2FA setup

                            await setup2FA(username, data.twofa_secret);

                        } else {

                            authMessage.textContent = data.message || 'Signup failed.';

                        }

                    } catch (error) {

                        console.error('Signup error:', error);

                        authMessage.textContent = 'Network error or server unavailable.';

                    }

                };

    

                const setup2FA = async (username, secret) => {

                    authMessage.textContent = '';

                    try {

                        const response = await fetch(`${API_BASE_URL}/2fa/setup/${username}`);

                        const data = await response.json();

    

                        if (response.ok) {

                            qrcodeContainer.innerHTML = `<img src="${data.qrcode_url}" alt="2FA QR Code">`;

                            qrcodeContainer.style.display = 'flex'; // Show QR code

                            showAuthSection('2fa');

                            // Store username temporarily for 2FA verification

                            localStorage.setItem('temp2faUser', username);

                        } else {

                            authMessage.textContent = data.message || 'Failed to set up 2FA.';

                        }

                    } catch (error) {

                        console.error('2FA setup error:', error);

                        authMessage.textContent = 'Network error or server unavailable during 2FA setup.';

                    }

                };

    

                const verify2FA = async (username, token) => {

                    authMessage.textContent = '';

                    try {

                        const response = await fetch(`${API_BASE_URL}/2fa/verify`, {

                            method: 'POST',

                            headers: { 'Content-Type': 'application/json' },

                            body: JSON.stringify({ username, twofa_token: token })

                        });

                        const data = await response.json();

    

                        if (response.ok) {

                            localStorage.removeItem('temp2faUser');

                            localStorage.setItem('loggedInUser', username);

                            loggedInUser = username;

                            showMainApp();

                        } else {

                            authMessage.textContent = data.message || '2FA verification failed.';

                        }

                    } catch (error) {

                        console.error('2FA verification error:', error);

                        authMessage.textContent = 'Network error or server unavailable during 2FA verification.';

                    }

                };

    

                const logoutUser = () => {

                    localStorage.removeItem('loggedInUser');

                    loggedInUser = null;

                    tempLoginUsername = '';

                    tempLoginPassword = '';

                    showAuthSection('login');

                };

    

                const reset2FA = async () => {

                    if (!loggedInUser) {

                        alert('You must be logged in to reset 2FA.');

                        return;

                    }

                    if (confirm('Are you sure you want to reset your 2FA? You will be logged out and need to set it up again.')) {

                        try {

                            const response = await fetch(`${API_BASE_URL}/2fa/setup/${loggedInUser}`, {

                                method: 'POST' // Using POST to indicate a change on the server

                            });

                            const data = await response.json();

    

                            if (response.ok) {

                                twofaResetQrcodeContainer.innerHTML = `<img src="${data.qrcode_url}" alt="New 2FA QR Code">`;

                                twofaResetModal.classList.remove('hidden');

                            } else {

                                alert(data.message || 'Failed to reset 2FA.');

                            }

                        } catch (error) {

                            console.error('2FA reset error:', error);

                            alert('Network error or server unavailable during 2FA reset.');

                        }

                    }

                };

    

                const get2FAStatus = async () => {

                    if (!loggedInUser) return;

                    try {

                        const response = await fetch(`${API_BASE_URL}/2fa/status/${loggedInUser}`);

                        const data = await response.json();

                        if (response.ok) {

                            twofaToggle.checked = data.enabled;

                        } else {

                            console.error('Failed to get 2FA status:', data.message);

                        }

                    } catch (error) {

                        console.error('Error getting 2FA status:', error);

                    }

                };

    

                const toggle2FA = async () => {

                    if (!loggedInUser) return;

                    const newStatus = twofaToggle.checked;

                    try {

                        const response = await fetch(`${API_BASE_URL}/2fa/toggle`, {

                            method: 'POST',

                            headers: { 'Content-Type': 'application/json' },

                            body: JSON.stringify({ username: loggedInUser, status: newStatus })

                        });

                        const data = await response.json();

                        if (response.ok) {

                            alert(data.message);

                        } else {

                            alert(data.message || 'Failed to toggle 2FA.');

                            // Revert the toggle on failure

                            twofaToggle.checked = !newStatus;

                        }

                    } catch (error) {

                        console.error('Error toggling 2FA:', error);

                        alert('Network error or server unavailable during 2FA toggle.');

                        // Revert the toggle on failure

                        twofaToggle.checked = !newStatus;

                    }

                };

    


                // --- Encryption/Decryption Functions ---

                const encryptData = (data, key) => {
                    if (!key) return { ciphertext: data, iv: null };
                    const iv = CryptoJS.lib.WordArray.random(16); // Generate a random 16-byte IV
                    const encrypted = CryptoJS.AES.encrypt(data, key, { iv: iv });
                    return { ciphertext: encrypted.toString(), iv: CryptoJS.enc.Hex.stringify(iv) };
                };

                const decryptData = (encryptedData, key, ivHex) => {
                    if (!key) return encryptedData;
                    if (!ivHex) return encryptedData; // Cannot decrypt without IV if it was encrypted with one
                    const iv = CryptoJS.enc.Hex.parse(ivHex);
                    const decrypted = CryptoJS.AES.decrypt(encryptedData, key, { iv: iv });
                    return decrypted.toString(CryptoJS.enc.Utf8);
                };

                const loadFormSubmissions = () => {
                    const encryptedData = localStorage.getItem('form-submissions-v1');
                    if (encryptedData) {
                        try {
                            const parsedData = JSON.parse(encryptedData);
                            const { ciphertext, iv } = parsedData;
                            const decryptedData = decryptData(ciphertext, encryptionKey, iv);
                            formSubmissions = JSON.parse(decryptedData);
                            if (encryptionKey) {
                                encryptionStatus.textContent = 'Data loaded and decrypted.';
                                encryptionStatus.className = 'text-center text-green-500 text-sm mt-2';
                            } else {
                                encryptionStatus.textContent = 'Data loaded (unencrypted).';
                                encryptionStatus.className = 'text-center text-green-500 text-sm mt-2';
                            }
                        } catch (e) {
                            console.error('Failed to decrypt or parse form submissions:', e);
                            formSubmissions = [];
                            encryptionStatus.textContent = 'Failed to load data. Incorrect key or corrupted data.';
                            encryptionStatus.className = 'text-center text-red-500 text-sm mt-2';
                        }
                    } else {
                        formSubmissions = [];
                        encryptionStatus.textContent = 'No form data found.';
                        encryptionStatus.className = 'text-center text-gray-500 text-sm mt-2';
                    }
                };

                const saveFormSubmissions = () => {
                    const dataToEncrypt = JSON.stringify(formSubmissions);
                    const { ciphertext, iv } = encryptData(dataToEncrypt, encryptionKey);
                    localStorage.setItem('form-submissions-v1', JSON.stringify({ ciphertext, iv }));
                    if (encryptionKey) {
                        encryptionStatus.textContent = 'Data saved and encrypted.';
                        encryptionStatus.className = 'text-center text-green-500 text-sm mt-2';
                    } else {
                        encryptionStatus.textContent = 'Data saved (unencrypted).';
                        encryptionStatus.className = 'text-center text-green-500 text-sm mt-2';
                    }
                };

    

                // --- Profile Picture Functions ---

                const loadProfilePicture = () => {

                    if (profilePictureDataURL) {

                        profilePictureIcon.src = profilePictureDataURL;

                        profilePictureIcon.classList.remove('hidden');

                    } else {

                        profilePictureIcon.src = '123.avif'; // Default stock image

                        profilePictureIcon.classList.remove('hidden'); // Ensure it's visible

                    }

                };

    

                // --- Initialization ---

                const updatePrioritySelection = (priority) => {
                    currentPriority = priority;
                    prioritySelector.querySelectorAll('button').forEach(button => {
                        button.classList.remove('ring-2', 'ring-blue-500');
                        if (button.dataset.priority === priority) {
                            button.classList.add('ring-2', 'ring-blue-500');
                        }
                    });
                };

    

                const updateFilterButtons = () => {
                    filterButtons.forEach(button => {
                        if (button.dataset.filter === currentFilter) {
                            button.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-gray-800', 'dark:text-gray-200');
                            button.classList.add('bg-blue-500', 'text-white');
                        } else {
                            button.classList.remove('bg-blue-500', 'text-white');
                            button.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-gray-800', 'dark:text-gray-200');
                        }
                    });
                };

    

                const addTask = (text) => {
                    if (text.trim() === '') {
                        validationWarning.textContent = 'Note cannot be empty!';
                        validationWarning.classList.remove('opacity-0');
                        addTaskForm.classList.add('form-shake');
                        setTimeout(() => {
                            validationWarning.classList.add('opacity-0');
                            addTaskForm.classList.remove('form-shake');
                        }, 1500);
                        return;
                    }

    

                    const newTask = {
                        id: Date.now(),
                        text: text.trim(),
                        completed: false,
                        priority: currentPriority,
                        color: noteColorClasses[Math.floor(Math.random() * noteColorClasses.length)],
                        timestamp: new Date().toLocaleString()
                    };
                    tasks.unshift(newTask);
                    localStorage.setItem('sticky-tasks-v5', JSON.stringify(tasks)); // Todo tasks are not encrypted
                    renderTasks();
                };

    

                const toggleComplete = (id) => {
                    tasks = tasks.map(task =>
                        task.id === id ? { ...task, completed: !task.completed } : task
                    );
                    localStorage.setItem('sticky-tasks-v5', JSON.stringify(tasks)); // Todo tasks are not encrypted
                    renderTasks();
                };

    

                const deleteTask = (id) => {
                    const noteEl = querySel(`[data-id="${id}"]`);
                    if (noteEl) {
                        noteEl.classList.add('note-exit');
                        noteEl.addEventListener('animationend', () => {
                            tasks = tasks.filter(task => task.id !== id);
                            localStorage.setItem('sticky-tasks-v5', JSON.stringify(tasks)); // Todo tasks are not encrypted
                            renderTasks();
                        });
                    }
                };

    

                const renderTasks = () => {
                    taskList.innerHTML = '';
                    const searchTerm = searchInput.value.toLowerCase();

    

                    const filteredAndSearchedTasks = tasks.filter(task => {
                        const matchesSearch = task.text.toLowerCase().includes(searchTerm);
                        if (currentFilter === 'all') return matchesSearch;
                        if (currentFilter === 'active') return matchesSearch && !task.completed;
                        if (currentFilter === 'completed') return matchesSearch && task.completed;
                        return false;
                    });

    

                    filteredAndSearchedTasks.forEach(task => {
                        const noteEl = document.createElement('div');
                        noteEl.className = `sticky-note rounded-lg p-4 shadow-md relative ${task.color} ${task.completed ? 'completed' : ''}`;
                        noteEl.dataset.id = task.id;

    

                        let pinColor;
                        if (task.priority === 'low') pinColor = 'var(--pin-low)';
                        else if (task.priority === 'medium') pinColor = 'var(--pin-medium)';
                        else pinColor = 'var(--pin-high)';

    

                        noteEl.innerHTML = `
                            <div class="note-pin" style="background-color: ${pinColor};" title="${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority"></div>
                            <div class="note-text font-handwriting text-2xl mb-4 flex-grow">${task.text}</div>
                            <div class="note-footer">
                                <span class="timestamp text-xs">${task.timestamp}</span>
                                <div class="flex items-center space-x-2">
                                    <button class="complete-btn p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10" title="Toggle Completion">
                                        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${task.completed ? 'M5 13l4 4L19 7' : 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'}"></path>
                                        </svg>
                                    </button>
                                    <button class="delete-btn p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10" title="Delete Note">
                                        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        `;

    

                        noteEl.querySelector('.complete-btn').addEventListener('click', () => toggleComplete(task.id));
                        noteEl.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));
                        noteEl.querySelector('.note-pin').addEventListener('click', (e) => {
                            e.stopPropagation();
                        });

    

                        taskList.appendChild(noteEl);
                    });
                };

    

                const updateCompletionProgressBar = () => {
                    const currentProgress = completionProgressBar.value;
                    let targetPercentage = 0;

    

                    if (tasks.length === 0) {
                        targetPercentage = 0;
                    } else {
                        const completedTasks = tasks.filter(task => task.completed).length;
                        targetPercentage = Math.round((completedTasks / tasks.length) * 100);
                    }

    

                    // Animate the first progress bar (JS-based)
                    const duration = 400; // milliseconds
                    const startTime = performance.now();

    

                    const animate = (currentTime) => {
                        const elapsedTime = currentTime - startTime;
                        const progress = Math.min(elapsedTime / duration, 1); // Ensure progress doesn't exceed 1

    

                        const animatedValue = currentProgress + (targetPercentage - currentProgress) * progress;
                        completionProgressBar.value = animatedValue;
                        completionPercentage.textContent = `${Math.round(animatedValue)}%`;

    

                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        }
                    };

    

                    requestAnimationFrame(animate);
                };

    

                // --- Form App Functions ---
                const showSlide = (index) => {
                    formSlides.forEach((slide, i) => {
                        slide.classList.toggle('active', i === index);
                    });
                    currentSlide = index;

                    // Update step indicator
                    const steps = document.querySelectorAll('.step-indicator');
                    steps.forEach((step, i) => {
                        const circle = step.querySelector('.step-circle');
                        const label = step.querySelector('.step-label');
                        const line = step.previousElementSibling;

                        if (i < index) {
                            circle.classList.remove('bg-gray-300', 'dark:bg-gray-600', 'text-gray-500', 'dark:text-gray-400');
                            circle.classList.add('bg-blue-500', 'text-white');
                            label.classList.remove('text-gray-500');
                            label.classList.add('text-blue-500');
                        } else if (i === index) {
                            circle.classList.remove('bg-gray-300', 'dark:bg-gray-600', 'text-gray-500', 'dark:text-gray-400');
                            circle.classList.add('bg-blue-500', 'text-white');
                            label.classList.remove('text-gray-500');
                            label.classList.add('text-blue-500');
                        } else {
                            circle.classList.remove('bg-blue-500', 'text-white');
                            circle.classList.add('bg-gray-300', 'dark:bg-gray-600', 'text-gray-500', 'dark:text-gray-400');
                            label.classList.remove('text-blue-500');
                            label.classList.add('text-gray-500');
                        }
                    });
                };

    

                const validateSlide1 = () => {
                    let isValid = true;
                    if (!formName.value.trim()) { formName.classList.add('border-red-500'); isValid = false; }
                    if (!formPhone.value.trim()) { formPhone.classList.add('border-red-500'); isValid = false; }
                    if (!formEmail.value.trim() || !formEmail.value.includes('@')) { formEmail.classList.add('border-red-500'); isValid = false; }
                    if (!formAddress.value.trim()) { formAddress.classList.add('border-red-500'); isValid = false; }
                    return isValid;
                };

    

                const submitForm = () => {
                    if (!validateSlide1()) return;

    

                    const newSubmission = {
                        id: Date.now(),
                        name: formName.value.trim(),
                        phone: formPhone.value.trim(),
                        email: formEmail.value.trim(),
                        address: formAddress.value.trim(),
                        books: formBooks.value.trim(),
                        driving: formDriving.value.trim(),
                        visit: formVisit.value.trim(),
                        movies: formMovies.value.trim(),
                        tvseries: formTvSeries.value.trim(),
                        medicalCondition: formMedicalCondition.value.trim(),
                        allergies: medicalAllergies.checked,
                        chronic: medicalChronic.checked,
                        medication: medicalMedication.checked,
                        timestamp: new Date().toLocaleString()
                    };
                    formSubmissions.push(newSubmission);
                    saveFormSubmissions();
                    alert('Form submitted successfully!');
                    // Reset form and go back to first slide
                    multiStepForm.reset();
                    showSlide(0);
                    // Optionally, switch to admin view
                    // showModule('form-admin-section');
                };

    

                // --- Form Admin Functions ---
                const renderFormSubmissions = () => {
                    formSubmissionsList.innerHTML = '';
                    const searchTerm = searchInput.value.toLowerCase();

    

                    const filteredSubmissions = formSubmissions.filter(submission => {
                        return submission.name.toLowerCase().includes(searchTerm) ||
                               submission.email.toLowerCase().includes(searchTerm) ||
                               submission.phone.includes(searchTerm);
                    });

    

                    if (filteredSubmissions.length === 0) {
                        formSubmissionsList.innerHTML = '<p class="text-center text-gray-500 dark:text-gray-400 col-span-full">No form submissions found.</p>';
                        return;
                    }

    

                    filteredSubmissions.forEach(submission => {
                        const submissionEl = document.createElement('div');
                        submissionEl.className = 'sticky-note rounded-lg p-4 shadow-md relative note-blue'; // Default color
                        submissionEl.dataset.id = submission.id;
                        submissionEl.innerHTML = `
                            <div class="note-text font-handwriting text-2xl mb-4 flex-grow">
                                <p><strong>Name:</strong> ${submission.name}</p>
                                <p><strong>Email:</strong> ${submission.email}</p>
                                <p><strong>Phone:</strong> ${submission.phone}</p>
                            </div>
                            <div class="note-footer">
                                <span class="timestamp text-xs">${submission.timestamp}</span>
                                <div class="flex items-center space-x-2">
                                    <button class="edit-form-btn p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10" title="Edit Submission">
                                        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2V9a2 2 0 00-2-2h-5m-2-3l-3 3m0 0l3 3m-3-3h13"></path></svg>
                                    </button>
                                    <button class="delete-form-btn p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10" title="Delete Submission">
                                        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                    </button>
                                </div>
                            </div>
                        `;

    

                        submissionEl.querySelector('.edit-form-btn').addEventListener('click', () => openEditModal(submission));
                        submissionEl.querySelector('.delete-form-btn').addEventListener('click', () => deleteFormSubmission(submission.id));
                        
                        formSubmissionsList.appendChild(submissionEl);
                    });
                };

    

                const deleteFormSubmission = (id) => {
                    if (confirm('Are you sure you want to delete this submission?')) {
                        formSubmissions = formSubmissions.filter(sub => sub.id !== id);
                        saveFormSubmissions();
                        renderFormSubmissions();
                    }
                };

    

                // --- Edit Form Modal Functions ---
                const openEditModal = (submission) => {
                    editingSubmissionId = submission.id;
                    // Populate form fields
                    editFormName.value = submission.name;
                    editFormPhone.value = submission.phone;
                    editFormEmail.value = submission.email;
                    editFormAddress.value = submission.address;
                    editFormBooks.value = submission.books;
                    editFormDriving.value = submission.driving;
                    editFormVisit.value = submission.visit;
                    editFormMovies.value = submission.movies;
                    editFormTvSeries.value = submission.tvseries;
                    editFormMedicalCondition.value = submission.medicalCondition;
                    editMedicalAllergies.checked = submission.allergies;
                    editMedicalChronic.checked = submission.chronic;
                    editMedicalMedication.checked = submission.medication;

    

                    showEditSlide(0); // Start at the first slide
                    editFormModal.classList.remove('hidden');
                };

    

                const closeEditModal = () => {
                    editFormModal.classList.add('hidden');
                    editingSubmissionId = null;
                    // Reset form and clear any validation errors
                    editMultiStepForm.reset();
                    editFormSlides.forEach(slide => {
                        slide.querySelectorAll('input, textarea').forEach(el => el.classList.remove('border-red-500'));
                    });
                };

    

                const showEditSlide = (index) => {
                    editFormSlides.forEach((slide, i) => {
                        slide.classList.toggle('active', i === index);
                    });
                    currentEditSlide = index;
                };

    

                const validateEditSlide1 = () => {
                    let isValid = true;
                    if (!editFormName.value.trim()) { editFormName.classList.add('border-red-500'); isValid = false; }
                    if (!editFormPhone.value.trim()) { editFormPhone.classList.add('border-red-500'); isValid = false; }
                    if (!editFormEmail.value.trim() || !editFormEmail.value.includes('@')) { editFormEmail.classList.add('border-red-500'); isValid = false; }
                    if (!editFormAddress.value.trim()) { editFormAddress.classList.add('border-red-500'); isValid = false; }
                    return isValid;
                };

    

                const saveEditedForm = () => {
                    if (!validateEditSlide1()) return;

    

                    const submissionIndex = formSubmissions.findIndex(sub => sub.id === editingSubmissionId);
                    if (submissionIndex === -1) return;

    

                    formSubmissions[submissionIndex] = {
                        ...formSubmissions[submissionIndex], // Keep original ID and timestamp
                        name: editFormName.value.trim(),
                        phone: editFormPhone.value.trim(),
                        email: editFormEmail.value.trim(),
                        address: editFormAddress.value.trim(),
                        books: editFormBooks.value.trim(),
                        driving: editFormDriving.value.trim(),
                        visit: editFormVisit.value.trim(),
                        movies: editFormMovies.value.trim(),
                        tvseries: editFormTvSeries.value.trim(),
                        medicalCondition: editFormMedicalCondition.value.trim(),
                        allergies: editMedicalAllergies.checked,
                        chronic: editMedicalChronic.checked,
                        medication: editMedicalMedication.checked,
                        // timestamp: new Date().toLocaleString() // Optionally update timestamp
                    };

    

                    saveFormSubmissions();
                    closeEditModal();
                    renderFormSubmissions(); // Re-render the list
                };

    

    

    




                const init = () => {
                    // Set initial theme to dark by default, or based on saved preference
                    const savedTheme = localStorage.getItem('sticky-theme-v5');
                    if (savedTheme === 'light') {
                        document.documentElement.classList.remove('dark');
                        document.body.classList.remove('dark');
                    } else {
                        document.documentElement.classList.add('dark');
                        document.body.classList.add('dark');
                    }
                    updateThemeIcons();
                    setupEventListeners();
                    loadFormSubmissions(); // Load form submissions with potential decryption
                    loadProfilePicture(); // Load profile picture

    

                    // Check if user is already logged in
                    if (loggedInUser) {
                        showMainApp();
                    } else {
                        showAuthSection('login');
                    }

    

                    // Set initial encryption key input value and status
                    encryptionKeyInput.value = encryptionKey;
                    if (encryptionKey) {
                        encryptionStatus.textContent = 'Encryption key set. Data is encrypted.';
                        encryptionStatus.className = 'text-center text-green-500 text-sm mt-2';
                    } else {
                        encryptionStatus.textContent = 'No encryption key set. Data is NOT encrypted.';
                        encryptionStatus.className = 'text-center text-red-500 text-sm mt-2';
                    }
                };

    

                // --- Theme Toggling ---

                const updateThemeIcons = () => {

                    const isDark = document.documentElement.classList.contains('dark');

                    themeIconLight.classList.toggle('hidden', isDark);

                    themeIconDark.classList.toggle('hidden', !isDark);

                };

    

                // --- Module Switching ---

                const showModule = (moduleId) => {
                    querySelAll('.module-section').forEach(section => {
                        section.classList.add('hidden');
                    });
                    getEl(moduleId).classList.remove('hidden');

                    // Stop all progress bar animations when switching modules
                    progressBarManager.stopAll();

                    // Handle search input visibility and placeholder
                    if (moduleId === 'todo-app-section') {
                        globalSearchInputContainer.classList.remove('hidden');
                        searchInput.placeholder = 'Search notes...';
                        searchInput.value = ''; // Clear search when switching
                        mainTitle.textContent = 'My Notes';
                        renderTasks();
                    } else if (moduleId === 'form-app-section') {
                        globalSearchInputContainer.classList.add('hidden');
                        mainTitle.textContent = 'User Form';
                        showSlide(0);
                    } else if (moduleId === 'form-admin-section') {
                        globalSearchInputContainer.classList.remove('hidden');
                        searchInput.placeholder = 'Search Forms...';
                        searchInput.value = ''; // Clear search when switching
                        mainTitle.textContent = 'Form Submissions';
                        renderFormSubmissions();
                    } else if (moduleId === 'settings-section') {
                        globalSearchInputContainer.classList.add('hidden');
                        searchInput.value = ''; // Clear search when switching
                        mainTitle.textContent = 'Settings';
                        get2FAStatus();
                    } else if (moduleId === 'progress-bar-section') {
                        globalSearchInputContainer.classList.add('hidden');
                        searchInput.value = ''; // Clear search when switching
                        mainTitle.textContent = 'Progress Bar Demos';
                        
                        // Start both progress bar animations
                        progressBarManager.startAnimation(getEl('progress-bar-fill-A'), getEl('percentage-display-A'), getEl('status-message-A'));
                        progressBarManager.startFailedAnimation(getEl('progress-bar-fill-B'), getEl('percentage-display-B'), getEl('status-message-B'));
                    }
                };

    

                // --- Side Menu Collapsing ---

                const toggleSideMenu = () => {

                    sideMenu.classList.toggle('collapsed');

                    mainContentArea.classList.toggle('sidebar-collapsed');

                };

    

                // --- Event Listeners Setup ---

                const setupEventListeners = () => {
                    // Theme toggle
                    themeToggle.addEventListener('click', () => {
                        const isDark = document.documentElement.classList.toggle('dark');
                        document.body.classList.toggle('dark');
                        localStorage.setItem('sticky-theme-v5', isDark ? 'dark' : 'light');
                        updateThemeIcons();
                    });

                    // --- Auth ---
                    showSignupBtn.addEventListener('click', () => showAuthSection('signup'));
                    showLoginBtn.addEventListener('click', () => showAuthSection('login'));
                    loginForm.addEventListener('submit', (e) => {
                        e.preventDefault();
                        loginUser(loginUsernameInput.value, loginPasswordInput.value);
                    });
                    signupForm.addEventListener('submit', (e) => {
                        e.preventDefault();
                        signupUser(signupUsernameInput.value, signupPasswordInput.value);
                    });
                    verifyTwofaBtn.addEventListener('click', () => {
                        const signupUser = localStorage.getItem('temp2faUser');
                        const token = twofaTokenInput.value;
                        if (signupUser && token) {
                            verify2FA(signupUser, token);
                        } else if (tempLoginUsername && token) {
                            loginUser(tempLoginUsername, tempLoginPassword, token);
                            tempLoginUsername = '';
                            tempLoginPassword = '';
                        } else {
                            authMessage.textContent = 'An error occurred. Please try logging in again.';
                        }
                    });
                    logoutBtn.addEventListener('click', logoutUser);

                    // --- Side Menu ---
                    menuToggleBtn.addEventListener('click', toggleSideMenu);
                    menuTodoApp.addEventListener('click', () => showModule('todo-app-section'));
                    menuFormApp.addEventListener('click', () => showModule('form-app-section'));
                    menuFormAdmin.addEventListener('click', () => showModule('form-admin-section'));
                    menuSettings.addEventListener('click', () => showModule('settings-section'));
                    menuProgressBar.addEventListener('click', () => showModule('progress-bar-section'));

                    // --- Todo App ---
                    addTaskForm.addEventListener('submit', e => { e.preventDefault(); addTask(taskInput.value); taskInput.value = ''; });
                    prioritySelector.addEventListener('click', e => {
                        if (e.target.tagName === 'BUTTON') {
                            updatePrioritySelection(e.target.dataset.priority);
                        }
                    });
                    searchInput.addEventListener('input', () => {
                        if (getEl('form-admin-section').classList.contains('hidden')) {
                            renderTasks();
                        } else {
                            renderFormSubmissions();
                        }
                    });
                    filterButtons.forEach(button => {
                        button.addEventListener('click', (e) => {
                            currentFilter = e.target.dataset.filter;
                            updateFilterButtons();
                            renderTasks();
                        });
                    });

                    // --- Multi-Step Form ---
                    formNext1.addEventListener('click', () => { if (validateSlide1()) showSlide(1); });
                    formPrev2.addEventListener('click', () => showSlide(0));
                    formNext2.addEventListener('click', () => showSlide(2));
                    formPrev3.addEventListener('click', () => showSlide(1));
                    multiStepForm.addEventListener('submit', e => { e.preventDefault(); submitForm(); });

                    // --- Edit Form Modal ---
                    editFormNext1.addEventListener('click', () => { if (validateEditSlide1()) showEditSlide(1); });
                    editFormPrev2.addEventListener('click', () => showEditSlide(0));
                    editFormNext2.addEventListener('click', () => showEditSlide(2));
                    editFormPrev3.addEventListener('click', () => showEditSlide(1));
                    editFormSave.addEventListener('click', saveEditedForm);
                    editFormCancel.addEventListener('click', closeEditModal);
                    editFormModal.addEventListener('click', (e) => {
                        if (e.target === editFormModal) {
                            closeEditModal();
                        }
                    });

                    // --- Settings Page ---
                    setEncryptionKeyBtn.addEventListener('click', () => {
                        encryptionKey = encryptionKeyInput.value;
                        localStorage.setItem('form-encryption-key', encryptionKey);
                        loadFormSubmissions();
                        renderFormSubmissions();
                    });
                    clearEncryptionKeyBtn.addEventListener('click', () => {
                        encryptionKeyInput.value = '';
                        encryptionKey = '';
                        localStorage.removeItem('form-encryption-key');
                        loadFormSubmissions();
                        renderFormSubmissions();
                    });
                    profilePictureUpload.addEventListener('change', (event) => {
                        const file = event.target.files[0];
                        if (file) {
                            const reader = new FileReader();
                            reader.onload = (e) => {
                                settingsProfilePicturePreview.src = e.target.result;
                                profilePictureDataURL = e.target.result;
                            };
                            reader.readAsDataURL(file);
                        }
                    });
                    saveProfilePictureBtn.addEventListener('click', () => {
                        if (profilePictureDataURL) {
                            localStorage.setItem('profile-picture', profilePictureDataURL);
                            alert('Profile picture saved!');
                            loadProfilePicture();
                        }
                    });
                    removeProfilePictureBtn.addEventListener('click', () => {
                        if (confirm('Are you sure you want to remove your profile picture?')) {
                            localStorage.removeItem('profile-picture');
                            profilePictureDataURL = '';
                            alert('Profile picture removed.');
                            loadProfilePicture();
                        }
                    });
                    
                    // --- 2FA Settings ---
                    reset2faBtn.addEventListener('click', reset2FA);
                    twofaToggle.addEventListener('change', toggle2FA); // Use 'change' not 'click'
                    twofaResetDoneBtn.addEventListener('click', () => {
                        twofaResetModal.classList.add('hidden');
                        logoutUser();
                    });
                };

                    

                                    init();

                    

                                });


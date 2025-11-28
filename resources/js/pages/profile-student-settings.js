// Profile Student Settings JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Profile student settings page loaded');
    
    // Profile form handling
    const profileForm = document.getElementById('student-profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            const firstName = document.getElementById('first_name').value.trim();
            const lastName = document.getElementById('last_name').value.trim();
            const email = document.getElementById('email').value.trim();
            
            if (!firstName || !lastName || !email) {
                e.preventDefault();
                showError('Please fill in all required fields');
                return;
            }
            
            if (!isValidEmail(email)) {
                e.preventDefault();
                showError('Please enter a valid email address');
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Saving...';
            }
        });
    }
    
    // Password form handling
    const passwordForm = document.querySelector('form[action*="password"]');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            const currentPassword = document.getElementById('current_password').value;
            const newPassword = document.getElementById('password').value;
            const confirmPassword = document.getElementById('password_confirmation').value;
            
            if (!currentPassword || !newPassword || !confirmPassword) {
                e.preventDefault();
                showError('Please fill in all password fields');
                return;
            }
            
            if (newPassword !== confirmPassword) {
                e.preventDefault();
                showError('New passwords do not match');
                return;
            }
            
            if (newPassword.length < 8) {
                e.preventDefault();
                showError('Password must be at least 8 characters long');
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Updating...';
            }
        });
        
        // Real-time password confirmation validation
        const newPasswordField = document.getElementById('password');
        const confirmPasswordField = document.getElementById('password_confirmation');
        
        if (newPasswordField && confirmPasswordField) {
            confirmPasswordField.addEventListener('input', function() {
                const newPassword = newPasswordField.value;
                const confirmPassword = this.value;
                
                if (confirmPassword && newPassword !== confirmPassword) {
                    this.classList.add('border-red-500');
                    this.classList.remove('border-gray-300');
                } else if (confirmPassword && newPassword === confirmPassword) {
                    this.classList.remove('border-red-500');
                    this.classList.add('border-green-500');
                } else {
                    this.classList.remove('border-red-500', 'border-green-500');
                    this.classList.add('border-gray-300');
                }
            });
        }
    }
    
    // Profile picture upload handling
    const profilePictureInput = document.getElementById('profile-photo-input');
    if (profilePictureInput) {
        profilePictureInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Validate file type
                const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
                if (!allowedTypes.includes(file.type)) {
                    showError('Please select a valid image file (JPG, PNG, or GIF)');
                    this.value = '';
                    return;
                }
                
                // Validate file size (max 5MB)
                if (file.size > 5 * 1024 * 1024) {
                    showError('Image file size must be less than 5MB');
                    this.value = '';
                    return;
                }
                
                // Preview the image
                const profilePreview = document.querySelector('.profile-photo-preview');
                if (profilePreview) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        if (profilePreview.tagName === 'IMG') {
                            profilePreview.src = e.target.result;
                        } else {
                            // Replace div with img
                            const img = document.createElement('img');
                            img.src = e.target.result;
                            img.className = profilePreview.className;
                            img.alt = 'Profile';
                            profilePreview.parentNode.replaceChild(img, profilePreview);
                        }
                    };
                    reader.readAsDataURL(file);
                }
            }
        });
    }
    
    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            // Remove all non-digits
            let value = this.value.replace(/\D/g, '');
            
            // Format as (XXX) XXX-XXXX
            if (value.length >= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            } else if (value.length >= 3) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            }
            
            this.value = value;
        });
    }
    
    // Show success message if redirected with success
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success')) {
        // Use session message if available, otherwise default message
        const successMeta = document.querySelector('meta[name="session-success"]');
        const message = successMeta ? successMeta.getAttribute('content') : 'Profile updated successfully!';
        
        // Use NotificationManager for consistent styling
        if (window.notificationManager) {
            window.notificationManager.show(message, 'success');
        } else {
            // Fallback if NotificationManager not ready
            setTimeout(() => {
                if (window.notificationManager) {
                    window.notificationManager.show(message, 'success');
                } else {
                    showSuccess(message);
                }
            }, 100);
        }
        
        // Clear the URL parameter
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});

// Helper functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/* app.js */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Tab Switching Functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to current button and content
            btn.classList.add('active');
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // 2. Accordion for Troubleshooting Items
    const troubleHeaders = document.querySelectorAll('.trouble-header');

    troubleHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const body = item.querySelector('.trouble-body');
            const isActive = item.classList.contains('active');

            // Close all other items first (optional, but clean)
            document.querySelectorAll('.trouble-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.trouble-body').style.maxHeight = null;
                }
            });

            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                body.style.maxHeight = null;
            } else {
                item.classList.add('active');
                body.style.maxHeight = body.scrollHeight + "px";
            }
        });
    });

    // 3. Copy-to-Clipboard functionality
    const copyButtons = document.querySelectorAll('.btn-copy');
    const toast = document.getElementById('toast');

    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Get the text content, cleaning up comments if needed
                let textToCopy = targetElement.textContent;
                
                // If it's a command list, clean up '$' prompts or extra spaces
                if (btn.classList.contains('cmd-only')) {
                    textToCopy = textToCopy.split('\n')
                        .map(line => {
                            let trimmed = line.trim();
                            if (trimmed.startsWith('$ ')) {
                                return trimmed.substring(2);
                            }
                            return trimmed;
                        })
                        .filter(line => line.length > 0 && !line.startsWith('#'))
                        .join(' && ');
                }

                navigator.clipboard.writeText(textToCopy.trim()).then(() => {
                    showToast("Salin ke Clipboard!", "✓");
                    
                    // Visual feedback on button
                    const originalHTML = btn.innerHTML;
                    btn.innerHTML = `<span style="color: var(--success)">✓ Disalin!</span>`;
                    setTimeout(() => {
                        btn.innerHTML = originalHTML;
                    }, 2000);
                }).catch(err => {
                    console.error("Gagal menyalin text: ", err);
                    showToast("Gagal menyalin text", "✗");
                });
            }
        });
    });

    function showToast(message, icon) {
        const toastText = toast.querySelector('.toast-text');
        const toastIcon = toast.querySelector('.toast-icon');
        
        toastText.textContent = message;
        toastIcon.textContent = icon;
        
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    // 4. Script Generator Logic
    const selectAndroid = document.getElementById('select-android');
    const selectMethod = document.getElementById('select-method');
    const generatorCmd = document.getElementById('generator-cmd');
    const generatorDesc = document.getElementById('generator-desc');

    function updateGeneratedScript() {
        const android = selectAndroid.value;
        const method = selectMethod.value;
        
        let script = "";
        let description = "";

        if (method === 'native') {
            description = "Metode ini memasang Antigravity CLI secara native di Termux menggunakan script installer patcher (TCMalloc 39-bit virtual address bypass) tanpa overhead emulator Linux.";
            
            if (android === 'android9') {
                script = `curl -fsSL https://raw.githubusercontent.com/wallentx/antigravity-cli-termux/dev/install.sh | bash`;
            } else {
                // Android 10+
                script = `curl -fsSL https://raw.githubusercontent.com/wallentx/antigravity-cli-termux/dev/install.sh | bash\n# Tambahan untuk Android 10+ (mengatasi seccomp & phantom processes):\n/system/bin/device_config put activity_manager max_phantom_processes 2147483647`;
            }
        } else {
            // Method is PRoot (Ubuntu)
            description = "Metode ini memasang Antigravity CLI di dalam distro Ubuntu yang diisolasi menggunakan proot-distro. Sangat cocok jika Anda membutuhkan integrasi dengan dependensi glibc standar secara lengkap.";
            
            if (android === 'android9') {
                script = `pkg update && pkg install proot-distro -y && proot-distro install ubuntu && proot-distro login ubuntu --shared-tmp -- sh -c "apt update && apt install curl git nodejs npm -y && curl -fsSL https://raw.githubusercontent.com/wallentx/antigravity-cli-termux/dev/install.sh | bash"`;
            } else {
                // Android 10+
                script = `pkg update && pkg install proot-distro -y && proot-distro install ubuntu && proot-distro login ubuntu --shared-tmp -- sh -c "apt update && apt install curl git nodejs npm -y && curl -fsSL https://raw.githubusercontent.com/wallentx/antigravity-cli-termux/dev/install.sh | bash"\n# Catatan Android 10+: Jalankan perintah Termux adb disable-phantom-processes jika container sering mati sendiri.`;
            }
        }

        generatorCmd.textContent = script;
        generatorDesc.textContent = description;
        
        // Recalculate heights if troubleshooting section is currently open (doesn't apply here, but clean)
    }

    if (selectAndroid && selectMethod) {
        selectAndroid.addEventListener('change', updateGeneratedScript);
        selectMethod.addEventListener('change', updateGeneratedScript);
        updateGeneratedScript(); // initial load
    }
});

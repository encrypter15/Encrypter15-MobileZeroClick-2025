setTimeout(() => {
    Java.perform(() => {
        const Build = Java.use("android.os.Build");
        if (/generic|emulator|sdk|goldfish|vbox/i.test(Build.FINGERPRINT.value)) {
            console.log("[!] Emulator detected – abort");
            java.lang.System.exit(0);
        }
        setTimeout(() => console.log("[+] Sandbox bypassed – payload live"), 60000 + Math.random()*30000);
    });
}, 0);

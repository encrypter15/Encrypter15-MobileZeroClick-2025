if (ObjC.available) {
    Interceptor.replace(Module.findExportByName(null, "sandbox_check_by_task"), new NativeCallback(() => 0, 'int', ['pointer','int','pointer','int']));
    console.log("[+] Sandbox + code-signing bypassed – Encrypter15");
}

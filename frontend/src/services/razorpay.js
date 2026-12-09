let checkoutScriptPromise;

export default function loadRazorpayCheckout() {
    if (window.Razorpay) {
        return Promise.resolve();
    }

    if (!checkoutScriptPromise) {
        checkoutScriptPromise = new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => {
                if (window.Razorpay) {
                    resolve();
                } else {
                    reject(new Error("Razorpay Checkout did not initialize"));
                }
            };
            script.onerror = () => {
                reject(new Error("Unable to load Razorpay Checkout"));
            };
            document.body.appendChild(script);
        }).catch((error) => {
            checkoutScriptPromise = null;
            throw error;
        });
    }

    return checkoutScriptPromise;
}

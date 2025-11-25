import { useEffect, useRef, useState } from "react";
import FormField from "~/client/common/components/form/FormField";
import GeoLocationButton from "~/client/common/components/form/GeoLocationButton";
import PhonePrefix from "~/client/common/components/form/PhonePrefix";
import TextareaField from "~/client/common/components/form/TextareaField";
import Arrow from "~/client/common/components/icons/Arrow";
import User from "~/client/common/components/icons/User";
import Document from "~/client/common/components/icons/Document";
import MailIcon from "~/client/common/components/icons/Mail";
import Location from "~/client/common/components/icons/Location";
// import { useToast } from "~/root";
// import { createQuote, getFormParams } from "~/utils/api.server";
// import { validationSchema } from "~/Schemas/towingRequest";
import {
    getQuoteFormErrors,
    mailTemplateToCustomer,
    mailTemplateToOwner,
} from "~/server/templates/towingRequest";
import {type ActionFunctionArgs, Form, useActionData, useNavigation} from "react-router";
import {sendAWSMail} from "~/server/utils/awsEmail";
import {validateForm} from "~/server/utils/validation";
interface ActionData {
    success?: boolean;
    result?: boolean;
    message?: string;
    errors?: {
        quoteFullName?: string;
        quotePhone?: string;
        quoteEmailAddress?: string;
        quoteRegoNumber?: string;
        quotePickupAddress?: string;
        quoteNotes?: string;
    };
}

import { z } from "zod";
import {saveQuotesHandler} from "~/server/modules/quotes/router";

export const phoneNumberRegex =
    /^(?:\+61|0)?(?:4[ \-]?\d{2}[ \-]?\d{3}[ \-]?\d{3}|2[ \-]?\d{2}[ \-]?\d{4}[ \-]?\d{4}|[3-9][ \-]?\d{2}[ \-]?\d{4}[ \-]?\d{4})$/;

// Function to normalize phone number by removing spaces and dashes
export const normalizePhoneNumber = (value: string) => {
    return value.replace(/[\s\-]/g, ""); // Remove spaces and dashes
};

export const validationSchema = z.object({
    quoteFullName: z
        .string()
        .min(3, { message: "Name must contain at least 3 character(s)" })
        .refine((value) => !/\d/.test(value), {
            message: "Name should not contain numbers.",
        }),
    quoteEmailAddress: z
        .string()
        .nullable()
        .refine((value) => {
            // If the value is null, it's valid
            if (value === "") return true;
            // If the value is a string, it must be a valid email
            return z.string().email().safeParse(value).success;
        }),
    quotePhone: z.string().refine(
        (value) => {
            const normalizedValue = normalizePhoneNumber(value);
            // Adjust the regex to handle possible missing area codes or incorrect prefixes
            return phoneNumberRegex.test(normalizedValue);
        },
        {
            message: "Invalid phone number",
        }
    ),
    quoteRegoNumber: z.string().nullable(),
    quotePickupAddress: z
        .string()
        .min(5, "This Pickup Address has to be filled."),
    quoteNotes: z.string().nullable(),
});


export const getFormParams = (formData: FormData) => {
    return {
        fullName: String(formData.get("quoteFullName")),
        emailAddress: formData.get("quoteEmailAddress")
            ? String(formData.get("quoteEmailAddress"))
            : undefined,
        phone: String(formData.get("quotePhone")),
        regoNumber: formData.get("quoteRegoNumber")
            ? String(formData.get("quoteRegoNumber"))
            : "",
        pickupAddress: String(formData.get("quotePickupAddress") ?? ""),
        notes: formData.get("quoteFullName")
            ? String(formData.get("quoteNotes"))
            : "",
    };
};

export const action = async ({ request }: ActionFunctionArgs) => {
    const formData = await request.formData();

    const email = (formData.get("quoteEmailAddress") as string) || "";

    return validateForm(
        formData,
        validationSchema,
        async () => {
            // aws is down
            const result = await saveQuotesHandler(getFormParams(formData));
            console.log(result);

            // if (email) {
            //     const customerMailData = mailTemplateToCustomer(formData);
            //     await sendAWSMail({
            //         body: customerMailData.content,
            //         subject: customerMailData.subject,
            //         to: email,
            //     });
            // }
            //
            // const ownerMailData = mailTemplateToOwner(formData);
            // const result = await sendAWSMail({
            //     body: ownerMailData.content,
            //     subject: ownerMailData.subject,
            //     to: process.env.TO_ADDRESS as string,
            // });

            return Response.json({ result: true }, { status: 200 as number });
        },
        (errors) =>
            Response.json(
                {
                    errors,
                    ...getQuoteFormErrors(formData),
                },
                { status: 400 }
            )
    );
};

const SecureText = () => {
    return (
        <p className="text-center text-sm text-gray-500 mt-4">
            🔒 Your information is secure and will never be shared
        </p>
    );
};

const SubmitButton = () => {
    return (
        <div className="pt-6">
            <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-blue-300 flex items-center justify-center gap-2 text-lg"
            >
                <span>Get Your Free Quote</span>
                <Arrow />
            </button>
            <SecureText />
        </div>
    );
};

const Header = () => {
    return (
        <header className="text-center mb-10 md:mb-14 px-4">
            <h1
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-5"
                style={{ viewTransitionName: "quote-heading" }}
            >
                Request a Quote
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-6">
                Get an instant quote for your towing needs. Fill out the form below and
                we'll respond within minutes.
            </p>

            {/* Trust indicators with matching transition name */}
            <div
                className="flex items-center justify-center gap-6 text-sm text-gray-500"
                style={{ viewTransitionName: "quote-cta" }}
            >
                <div className="flex items-center gap-2">
                    <svg
                        className="w-5 h-5 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                    >
                        <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                        />
                    </svg>
                    <span className="font-medium">Fast Response</span>
                </div>
                <div className="flex items-center gap-2">
                    <svg
                        className="w-5 h-5 text-blue-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                    >
                        <path
                            fillRule="evenodd"
                            d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                        />
                    </svg>
                    <span className="font-medium">No Obligation</span>
                </div>
            </div>
        </header>
    );
};

const SubHeading = ({
                        serialNumber,
                        subHeading,
                    }: {
    serialNumber: number;
    subHeading: string;
}) => {
    return (
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-200">
      <span className="flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-600 rounded-full text-sm font-bold">
        {serialNumber}
      </span>
            {subHeading}
        </h3>
    );
};

const QuoteForm = () => {
    const actionData = useActionData<ActionData>();
    const [address, setAddress] = useState("");
    const [isLoadingLocation, setIsLoadingLocation] = useState(false);
    const $form = useRef<HTMLFormElement>(null);
    const { state } = useNavigation();
    // const { showToast } = useToast();
    // Track if we've already shown toast for this actionData
    const processedActionData = useRef<ActionData | undefined>(undefined);
    // Show toast when actionData changes
    // useEffect(() => {
    //     if (!actionData || actionData === processedActionData.current) {
    //         return;
    //     }
    //     // Success case
    //     if (actionData.success || actionData.result) {
    //         showToast(
    //             actionData.message ||
    //             "Thanks! We've received your request. Our team will be in touch shortly.",
    //             "success"
    //         );
    //     }
    //     // Validation errors
    //     else if (actionData.errors) {
    //         showToast("Please fix the errors in the form", "error");
    //     }
    //     // Generic error
    //     else if (actionData.message) {
    //         showToast(
    //             "Something went wrong! Please try again or call us at 1300 115 732.",
    //             "error"
    //         );
    //     }
    //
    //     processedActionData.current = actionData;
    // }, [actionData, showToast]);

    // Reset form on successful submission
    useEffect(() => {
        if (state === "idle" && (actionData?.result || actionData?.success)) {
            $form.current?.reset();
            setAddress("");
        }
    }, [actionData?.result, actionData?.success, state]);

    useEffect(() => {
        if (state === "idle" && actionData?.result) {
            $form.current?.reset();
            setAddress("");
        }
    }, [actionData?.result, state]);

    // Geolocation functionality
    useEffect(() => {
        const options = {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0,
        };

        function success(pos: GeolocationPosition) {
            const { latitude, longitude } = pos.coords;
            getAddressFromCoordinates(latitude, longitude);
        }

        function errors(err: GeolocationPositionError) {
            console.warn(`Geolocation error (${err.code}): ${err.message}`);
            setIsLoadingLocation(false);
        }

        if (navigator.geolocation) {
            navigator.permissions
                .query({ name: "geolocation" })
                .then((result) => {
                    if (result.state === "granted") {
                        setIsLoadingLocation(true);
                        navigator.geolocation.getCurrentPosition(success, errors, options);
                    }
                })
                .catch((err) => {
                    console.warn("Permission query failed:", err);
                });
        }
    }, []);

    // Call your Remix resource route instead of external API
    const getAddressFromCoordinates = async (
        latitude: number,
        longitude: number
    ) => {
        try {
            const response = await fetch(
                `/api/geocode?lat=${latitude}&lng=${longitude}`
            );

            if (response.ok) {
                const data = await response.json();
                if (data.success && data.address) {
                    setAddress(data.address);
                }
            }
        } catch (error) {
            console.error("Reverse geocoding failed:", error);
        } finally {
            setIsLoadingLocation(false);
        }
    };

    const handleUseCurrentLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }

        setIsLoadingLocation(true);

        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                getAddressFromCoordinates(latitude, longitude);
            },
            (err) => {
                console.warn(`Geolocation error (${err.code}): ${err.message}`);
                setIsLoadingLocation(false);
                alert(
                    "Unable to retrieve your location. Please enter your address manually."
                );
            },
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0,
            }
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50 flex flex-col">
            {/* Main Content Area */}
            <main className="flex-1 w-full px-4 py-8 md:py-12 lg:py-16">
                <div className="max-w-2xl mx-auto w-full">
                    <Header />

                    {/* Form Card */}
                    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 border border-gray-100">
                        <Form className="space-y-6" method="post" ref={$form}>
                            {/* Contact Information */}
                            <div className="space-y-5">
                                <SubHeading serialNumber={1} subHeading="Contact Information" />
                                <FormField
                                    id="quoteFullName"
                                    label="Full Name"
                                    name="quoteFullName"
                                    type="text"
                                    placeholder="John Doe"
                                    required
                                    error={actionData?.errors?.quoteFullName}
                                    icon={<User />}
                                />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        id="quotePhone"
                                        label="Phone"
                                        name="quotePhone"
                                        type="tel"
                                        placeholder="400 000 000"
                                        required
                                        error={actionData?.errors?.quotePhone}
                                        prefix={<PhonePrefix />}
                                    />

                                    <FormField
                                        id="quoteEmailAddress"
                                        label="Email"
                                        name="quoteEmailAddress"
                                        type="email"
                                        placeholder="john@example.com"
                                        error={actionData?.errors?.quoteEmailAddress}
                                        icon={<MailIcon />}
                                    />
                                </div>
                            </div>

                            {/* Vehicle & Location Details */}
                            <div className="space-y-5 pt-4">
                                <SubHeading
                                    serialNumber={2}
                                    subHeading="Vehicle & Location Details"
                                />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        id="quoteRegoNumber"
                                        label="Registration Number"
                                        name="quoteRegoNumber"
                                        type="text"
                                        placeholder="ABC123"
                                        error={actionData?.errors?.quoteRegoNumber}
                                        icon={<Document />}
                                    />

                                    <div className="md:col-span-2">
                                        <div className="space-y-2">
                                            <FormField
                                                id="quotePickupAddress"
                                                label="Pickup Address"
                                                name="quotePickupAddress"
                                                type="text"
                                                placeholder="199 Lighthouse Road, Byron Bay NSW 2481"
                                                required
                                                value={address}
                                                onChange={(e) => setAddress(e.target.value)}
                                                onClear={() => setAddress("")}
                                                showClearButton={true}
                                                error={actionData?.errors?.quotePickupAddress}
                                                icon={<Location />}
                                            />
                                            <GeoLocationButton
                                                handleUseCurrentLocation={handleUseCurrentLocation}
                                                isLoadingLocation={isLoadingLocation}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <TextareaField
                                    id="quoteNotes"
                                    label="Additional Notes"
                                    name="quoteNotes"
                                    error={actionData?.errors?.quoteNotes}
                                    placeholder="Any specific instructions or vehicle conditions we should know about..."
                                    rows={4}
                                />
                            </div>

                            <SubmitButton />
                        </Form>
                    </div>
                </div>
            </main>
        </div>

    );
};

export default QuoteForm;

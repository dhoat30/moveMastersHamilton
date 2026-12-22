

import { NextResponse } from 'next/server'
import { quoteConsentText } from '@/utils/getQuoteFormData';
const HUBSPOT_API_KEY = process.env.HUBSPOT_API_KEY;
const HUBSPOT_PORTAL_ID = process.env.HUBSPOT_PORTAL_ID;

export async function POST(req, res) {
    const { hubspotFormObject, hubspotFormID } = await req.json();


    var payload = JSON.stringify({
        "submittedAt": new Date().getTime(),
        "fields": hubspotFormObject,

        "legalConsentOptions": {
            "consent": {
                "consentToProcess": true,
                "text": quoteConsentText
            }
        }
    })

    // hubspot request options
    var postOptions = {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${HUBSPOT_API_KEY}`,
            'Content-Type': 'application/json'
        },
        body: payload,
        redirect: 'follow'
    };

    try {
        // submit form
        const response = await fetch(`https://api.hsforms.com/submissions/v3/integration/secure/submit/${HUBSPOT_PORTAL_ID}/${hubspotFormID}`, postOptions);
        const data = await response.json().catch(() => null);
        return NextResponse.json({ success: response.ok, data });
    } catch (error) {
        console.error(error);
        // const err = await error.json();
        return NextResponse.json({ message: error, success: false });
        // res.status(500).send('Error sending email');

    }
}

export async function GET(req, res) {
    const response = await res.json();
    return NextResponse.json( response);

};

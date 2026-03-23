const Buffer = require('buffer').Buffer;

const token = 'ZXlKcFpDSTZJbUZsWmpRMFpESXRNalEyWkMwMFkyTmxMV0l6TkRndE1qVTJNQ0lzSW1OdlpHbG5iMUIxWW14cFkyRmtiM0lpT2pBc0ltTnZaR2xuYjFOdlpuUjNZWEpsSWpvNU1EazFNeXdpYzJWeGRXVnVZMmxoYkVsdWMzUmhiR0ZqWVc4aU9qSjk6ZXlKcFpDSTZJalkwTVRCak5qa3RNVE5oTmkwMFpEQTJMVGszWXpZdE9HVTBZelZoTmpOa1kyRXdPRFppTWpkaU1XRXRPREF6TnkwaUxDSmpiMlJwWjI5UWRXSnNhV05oWkc5eUlqb3dMQ0pqYjJScFoyOVRiMlowZDJGeVpTSTZPVEE1TlRNc0luTmxjWFZsYm1OcFlXeEpibk4wWVd4aFkyRnZJam95TENKelpYRjFaVzVqYVdGc1EzSmxaR1Z1WTJsaGJDSTZNU3dpWVcxaWFXVnVkR1VpT2lKd2NtOWtkV05oYnlJc0ltbGhkQ0k2TVRjek1ETXhNelV3TnpVeE4zMA==';
const decodedBase64 = Buffer.from(token, 'base64').toString('latin1');

console.log('==> decodedBase64 ==> ', decodedBase64);
let splited = decodedBase64.split(':');

const first = decodedBase64.split(':')[0];
const second = decodedBase64.split(':')[1];

console.log('==> x ==> ', {
    splited,
    first,
    second
});

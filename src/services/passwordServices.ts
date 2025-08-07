export default function geratePass(){ 
    let password:string = '';

    let characters:string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ@$#!%*&.:;/?1234566789abcdefghijklmnopqrstuvxwz';
    let passwordLength = 8;

    for( let i = 0; i < passwordLength; i++){ 
        password += characters.charAt(
            Math.floor(Math.random() * characters.length)
        )
    }



    return password;
}
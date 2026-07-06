import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
    private auth = {
        "module" : "Auth"
    }
    getAuth() {
        return this.auth;
    }

}

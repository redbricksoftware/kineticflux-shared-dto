/** What svc made a secret for. A secret without it was made by a person. */
export var SecretMadeForENUM;
(function (SecretMadeForENUM) {
    /** The credentials of a connector instance that a person typed in. */
    SecretMadeForENUM["CONNECTION"] = "CONNECTION";
    /** The tokens that a connector instance got by signing in at the vendor. */
    SecretMadeForENUM["OAUTH"] = "OAUTH";
    /** The model provider key of one person for Assist. */
    SecretMadeForENUM["ASSIST_USER"] = "ASSIST_USER";
    /** The model provider key of an organization for Assist. */
    SecretMadeForENUM["ASSIST_ORG"] = "ASSIST_ORG";
    /** What token-svc signs its messages to svc with. */
    SecretMadeForENUM["BILLING"] = "BILLING";
})(SecretMadeForENUM || (SecretMadeForENUM = {}));

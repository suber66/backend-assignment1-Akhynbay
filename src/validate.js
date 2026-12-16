export function validate(body, isRequired = true) {
    const errs = [];
    const curr_year = new Date().getFullYear();
    if (isRequired || body.tittle !== undefined) {
        if (typeof body.tittle != "string" || body.tittle.trim() == "") {
            errs.push("tittle must be a non empty string");
        }
    }
    if (isRequired || body.author !== undefined) {
        if (typeof body.author != "string" || body.author.trim() == "") {
            errs.push("author must be a non empty string");
        }
    }
    if (body.year !== undefined) {
        if (typeof body.year != "number" || body.year < 1450 || body.year > curr_year) {
            errs.push(`year must be a number between 1450 and ${curr_year}`);
        }
    }
    if (body.isRead !== undefined) {
        if (typeof body.isRead != "boolean") {
            errs.push("isRead must be a boolean");
        }
    }
    return errs;
}
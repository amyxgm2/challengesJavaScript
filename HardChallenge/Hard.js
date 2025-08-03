function safety() {
    const ppi = {
        firstName: "John",
        ssn: "000-00-000"
    };

    function getName() {
        console.log(ppi.firstName)
    }

    return getName;

}

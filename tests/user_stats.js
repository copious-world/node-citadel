let CitadelClient = require("../index")


// "http://localhost/blog-search/224edbeb-c19d-4ce2-9844-96c2fed6426e/any|create_date/1/0"
//  http://localhost/load_demos/62c8ea27-617a-45ac-b080-9aee85f0554b/any%7Ccreate_date/1/0
//  http://localhost/load_demos/62c8ea27-617a-45ac-b080-9aee85f0554b/any%7Ccreate_date/3/0   (how many start index)

let user_name = process.argv[2]

async function run() {
    let cit = new CitadelClient()

    await cit.connect()
    console.log("connected")

    console.log("logging in as admin")
    console.log(await cit.user('home_test'))
    console.dir(await cit.password('test_it_today'))
    //
    let data = await cit.query_username(user_name)
    console.log(typeof data)
    console.log(data)
    if ( typeof data === "string" ) {
        let stats = await cit.aide_get_user_parameters(user_name)
        console.dir(stats)
    }
    //
    await cit.logout()
    await cit.disconnect()
}


if ( user_name ) {
    run()
}

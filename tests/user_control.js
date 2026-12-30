let CitadelClient = require("../index")


// "http://localhost/blog-search/224edbeb-c19d-4ce2-9844-96c2fed6426e/any|create_date/1/0"
//  http://localhost/load_demos/62c8ea27-617a-45ac-b080-9aee85f0554b/any%7Ccreate_date/1/0
//  http://localhost/load_demos/62c8ea27-617a-45ac-b080-9aee85f0554b/any%7Ccreate_date/3/0   (how many start index)

let user_purge = process.argv[2]
user_purge = user_purge ? true : false

async function run() {
    let cit = new CitadelClient()

    await cit.connect()
    console.log("connected")
    let time_data = await cit.server_time()
    console.log(time_data)
    console.log()
    console.log("----")

    console.log("logging in as admin")
    console.log(await cit.user('home_test'))
    console.dir(await cit.password('test_it_today'))


    let u_list = await cit.list_users("") 
    console.dir(u_list)

    let i = 0
    for ( let usr of u_list ) {
        let pars = false
        if ( usr.access === '6' ) {
            pars = await cit.aide_get_user_parameters(usr.display_name)
            console.dir(pars)
        } else {
            if ( (usr.display_name === 'remarkabledarkable')  ) {
                pars = await cit.aide_get_user_parameters("remarkable_darkable")
            } else if ( (usr.display_name === 'sheepdog') ) {
                pars = await cit.aide_get_user_parameters("sheep_dog")
            }
            if ( pars ) {
                console.dir(pars)
                if ( await cit.rename_user(pars.fullname,`goneuser${i}`) ) {
                    console.log("removed",pars.fullname)
                }
                i++
            } else {
                if ( usr.display_name.startsWith("goneuser") ) {
                    pars = await cit.aide_get_user_parameters(usr.display_name)
                    pars.axlevel = 0
                    await cit.aide_set_user_parameters(pars)
                }
            }
        }
    }

    let e_list = cit.get_error_list()
    for ( let e of e_list ) {
        console.log(e)
    }

    if ( user_purge ) {
        await cit.initiate_auto_purger()
    }

        //
    await cit.logout()
    await cit.disconnect()
}



run()

# node-citadel

A nodejs module providing a class for communicating with a citadel.org groupware server.

In keeping a small footprint for my website, I decided to use webcit and the citadel server. 

The citadel server provides sufficient functionality for groupware and has been well established for some time. I needed to capture messages from my web page, e.g. contact, etc. And, I wanted to have a cleaner signup page, among other things. So, I created small express.js services that needed to log into citadel and send commands. Mail is important, too.

After getting that to work, I decided to provide a method for each possible citadel call. 
Most of these calls are straight forward. There are some peculiarities with node.js and async programming that results in fairly different code from the **C** implementation found in the citadel command line interface.

After leaving this module alone for a while, I deciced to revisit it in order to complete the calls and test the interfaces. Now, this module is targted for use in [captcha-igid-merged-nc]().  

## updates at citadel.org

I started this update, fortuitously, at the same time that citadel.org started making updates to their interfaces.  This works out well. I have to create my own interfaces for mail, blogs, etc. This is because they have to reside in particular frames. But, the user interface that webcit provides works well for managing the backend on a single node.

## state of this package

This package is being published to get it into the **copious-transitions-app** ,**captcha-igid-merged-nc**. 

It might be considered experimental for at least a few days. 

This package pretty straight-forward. Anyone, who might want to do some testing, make changes to methods, etc. might not have too much difficutly just trying it out, writing sets, etc.

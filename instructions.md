# Kolibri

## Documentation

[Kolibri user guide](https://kolibri.readthedocs.io/) · [Manage learning resources](https://kolibri.readthedocs.io/en/latest/manage/resources.html) · [Learning Equality](https://learningequality.org/kolibri/)

## What you get on StartOS

A local classroom for coaches and learners. After content is imported, learners on the same network can sign in, study, and return to their work during an internet outage. StartOS backs up the learning materials and the facility’s records together.

## Getting set up

1. Start Kolibri and open its **Kolibri** interface on your trusted local network. Complete the setup wizard before sharing the address. For a new classroom, create a new facility and its administrator account. Keep that password.
2. On a computer with internet access, use Kolibri to download your chosen channel. You can also import a previously exported `KOLIBRI_DATA` folder from removable media into Kolibri on that computer.
3. Bring the computer onto the server’s local network. In the server’s Kolibri interface, sign in as an administrator, open **Device → Channels**, choose the import option and select the local computer as the source. If discovery does not list it, enter the computer’s Kolibri address. Select just the resources your class needs.
4. Under **Facility**, create a class, create learner accounts and enrol them. Under **Coach**, create a lesson in that class, add the imported resources and make the lesson visible to learners. Give learners the **Kolibri** interface address.
5. Sign in as a learner to open the lesson. As a coach, open the class report to see who has started and who has finished.

## Interactive resources

Kolibri loads interactive activities from its **Interactive resources** interface. Keep that interface reachable from the same learner devices as the classroom. If you use a custom domain or another gateway, expose both interfaces, then choose the matching resource address under **Actions & Config → Set resource address**.

## Backup and recovery

Include Kolibri in your StartOS backups. StartOS briefly stops the service to copy its database and materials and restarts it afterward if it was running. Schedule backups outside class hours when possible. To recover on another server, restore Kolibri from the StartOS backup and open its new classroom address. Sign in with your previous account, check an assigned lesson and open the coach report. If the resources address changed, review it in Actions & Config.

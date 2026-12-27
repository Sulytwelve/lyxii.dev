---
docId: "NOTE-007"
title: "I built a web page that connects to my phone over USB"
summary: "Lyxii ADB manages Android devices in a browser. Pick a phone, approve USB debugging on its screen, and you can start browsing files and apps."
date: "2026-12-28"
category: "Developer tools"
tags: ["Android", "WebUSB", "ADB"]
readTime: "2 min"
---

When I tested Lyxii ADB, I clicked Connect on my computer and approved USB debugging on my phone. The page showed the Android version and battery status. I opened the file manager and saw the folders in shared storage. The Shizuku page even found the installed version and an available launcher. At that point I hadn’t asked the tool to write anything to my phone.

That’s the part of the experience I want to keep. Sometimes all I want is a quick look at what’s on a device.

## At the other end of the cable

Once the page loads, the browser talks to the phone’s ADB daemon over [WebUSB](https://developer.mozilla.org/en-US/docs/Web/API/WebUSB_API). There’s no companion program to install on the computer and no account to create. Files and package lists stay local. The browser generates its own debugging key and, by default, keeps it in memory for the life of the tab.

There’s a slightly confusing detail if you already use ADB in a terminal. The two clients have separate keys, but they need the same USB interface. A phone that already trusts your command-line tools may ask for approval again when the browser connects. And if the desktop ADB server still holds the interface, the browser can’t claim it.

## What happens when I click that button?

Take a preinstalled app. One phone can have an owner, a work profile, and other users. Before I click Uninstall, I want to see the device, Android user ID, package name, and command. Afterwards, the tool checks the package state for that user again. If the system refused the request, I want to see that refusal.

Restore is another word worth spelling out. If the system still has the APK, it may be possible to reinstall it for that user. That won’t bring back deleted app data. The vendor components page matches exact package names and shows sources and known side effects, leaving each decision to the person holding the phone.

I used Lyxii for the project name. You’ll usually find my code under [sulytwelve](https://github.com/Sulytwelve). The site is still in pre-release testing, with `adb.lyxii.dev` as its planned home. I’ve checked the read-only flow on one Android 12 phone. Other devices, OS versions and write operations need separate tests.

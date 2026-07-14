// Node.js is a first-class platform for networked I/O: TCP, UDP, HTTP/HTTPS/HTTP2, TLS, DNS, WebSockets, and higher-level   protocols are supported either in core or via mature libraries.
// It's built on an event-driven, non‑blocking I/O model (libuv + event loop) which makes it well suited for high-concurrency network servers and clients.

import dgram from "node:dgram" ;  // UDP datagram sockets ;
import net from "node:net" ;  // TCP sockets ;
import http from "node:http" ; // HTTP severs and clients ; 
import https from "node:https" ; // HTTPS servers and clients ;
import dns from "node:dns" ; // DNS lookups and resolution ; 


import os from "node:os" ; // OS utilities ; 


console.log("Node.js Networking Interfaces Demo",  os.networkInterfaces()) ;

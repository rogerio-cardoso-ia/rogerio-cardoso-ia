---
title: "Pod vs load balancer: why run at least 2 pods?"
description: "A pod is a running copy of your system; the load balancer spreads requests across the copies. With a single pod, any failure means the system is down."
cover: "1 pod fails, the other holds"
summary: ["A pod is a running copy of your system. The load balancer sits in front and decides which copy serves each request.", "When lots of requests arrive, it splits them across the pods and nobody waits in line.", "With 2 pods, if one fails or its server stops, the other takes everything and the user doesn't even notice. With 1, the system goes down."]
---

Think of a supermarket. The **checkouts** are the pods: each one does exactly the same job. At the start of the line there's an **attendant** pointing "go to checkout 2, it's free". That attendant is the load balancer.

## What each one is

- **Pod:** a running copy of your system. In Kubernetes it's the smallest unit that starts and stops. Two identical copies, two pods.
- **Load balancer:** sits in front of the pods and decides who serves each request. It only sends traffic to pods that are ready and healthy.

In Kubernetes, the **Service** plays this role inside the cluster. For traffic coming from outside, an Ingress or a cloud load balancer goes in front.

## One request arrives

With a single request, any pod can handle it. The balancer picks one and that's it. Here a second pod looks like waste.

## Many arrive

Now there are hundreds at the same time. The balancer **splits** them: half to each pod. Each one works on half the load, and nobody waits in line for a single checkout.

If the load keeps growing, you can add more pods (Kubernetes does this on its own with autoscaling).

## Why 2, not 1

The main reason **isn't performance, it's staying up**. Pods fail: they run out of memory, hit an error, the server (node) they run on goes into maintenance or stops.

- **With 1 pod:** it failed, the system is down until it comes back.
- **With 2 pods:** one failed, the balancer sends everything to the other. The user doesn't even notice.

That's why 2 is the **minimum** for anything that can't stop. It's not the ideal number: the ideal is whatever your load calls for.

## What makes the 2 pods count

- **On different servers.** Two pods on the same node go down together if the node goes down. Use spreading rules (anti-affinity or topology spread).
- **Health checks configured.** The readiness probe tells the balancer when the pod is ready. Without it, it sends requests to a pod that's still starting.
- **No state in the pod's memory.** If the user's session lives in pod A and it fails, pod B doesn't know who the user is. Keep sessions and cache outside (database, Redis).
- **Can each pod handle the peak alone?** If each one only handles half the load, when one fails the other goes down too. Size for the day one is missing.

**Read next:** [Jar, Docker, image, container and pod: who is who](/artigos/jar-docker-imagem-container-pod/), to understand what runs inside each pod.

---

**References:** [Service, Kubernetes documentation](https://kubernetes.io/docs/concepts/services-networking/service/); [Liveness, readiness and startup probes](https://kubernetes.io/docs/concepts/workloads/pods/probes/); [Pod Topology Spread Constraints](https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/).

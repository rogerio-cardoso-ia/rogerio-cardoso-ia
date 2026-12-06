---
title: "Jar, Docker, image, container and pod: who is who"
description: "From Java's .jar to a pod in Kubernetes: the Dockerfile is the recipe, the image is the frozen package, the container is the image running and the pod is the shell Kubernetes puts around it."
cover: ".jar → image → pod"
summary: ["The .jar is your Java system packaged, but it still depends on Java installed on the machine. The image bundles Java and the .jar in one package that runs the same anywhere.", "Docker is the tool that builds the image (docker build) from a recipe, the Dockerfile. An image running is a container: the image is the class, the container is the object.", "Kubernetes doesn't run loose containers: it puts the container inside a pod. Two pods are two running copies of the same image."]
---

Every Java dev has heard it: "it works on my machine". The .jar runs on your computer, but on the server the Java version is different, a variable is missing, the operating system changes. Containers were born to end that conversation.

These are five words that show up together and confuse a lot of people. Let's go one by one, with a Java example.

## The .jar

It's your system packaged in a single file. In a Spring Boot project, for example:

```sh
mvn package
# generates target/shop-api.jar
java -jar target/shop-api.jar
```

The problem: to run, the machine needs the **right Java installed**. The .jar carries your code, not the environment.

## The Dockerfile

It's the **recipe**. It says which Java to use, where to put the .jar and how to start the system:

```dockerfile
# Stage 1: compile the project and build the .jar
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -q package -DskipTests

# Stage 2: final image, only the Java runtime and the .jar
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

The two stages make the final image smaller: Maven and the source code stay behind, only the .jar and Java go to production.

## The image

It's the result of following the recipe: **Java, the .jar and everything they need, frozen in a single package**. The image doesn't change and runs the same on your laptop, on the test server and in production.

```sh
docker build -t shop-api:1.0 .
```

The `1.0` is the tag. New system version, new image with a new tag. You don't "update" an image: you build another one.

## The registry

It's the **shelf** where images are stored for the server to download. It can be Docker Hub, your cloud's registry or an internal one.

```sh
docker push registry.example.com/shop-api:1.0
```

## The container

It's the **image running**. For a Java programmer, the comparison is direct: the image is the class, the container is the object. From the same image you can start as many containers as you want.

```sh
docker run -p 8080:8080 shop-api:1.0
```

If the container dies, nothing is lost from the image: just start another identical one.

## What about Docker?

Docker is **the tool** that builds the image and runs the container. It's not the only one: there are Podman, containerd and others. They understand each other because they follow the same open image standard (OCI).

In fact, Kubernetes stopped using Docker to run containers in version 1.24. But it runs the images you built with Docker just fine. That's why, day to day, Docker is still the most common way to build and test images on your machine.

## The pod

Kubernetes doesn't run loose containers. It puts the container inside a **pod**, the smallest unit it starts, stops and replaces. The pod gets its own IP and can have more than one container (for example, a helper that collects logs), but most of the time it's **one container per pod**.

You don't create pods by hand. You tell Kubernetes how many copies you want, and it takes care of the rest:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: shop-api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: shop-api
  template:
    metadata:
      labels:
        app: shop-api
    spec:
      containers:
        - name: shop-api
          image: registry.example.com/shop-api:1.0
          ports:
            - containerPort: 8080
```

`replicas: 2` means **two pods, each with a container from the same image**. If one goes down, Kubernetes starts another identical one, because the image is there on the shelf.

## Putting it all together

- **.jar:** your code, packaged.
- **Dockerfile:** the recipe.
- **Image:** the recipe done and frozen.
- **Registry:** where the image is stored.
- **Container:** the image running.
- **Pod:** Kubernetes' shell around the container.
- **Docker:** the tool that builds and runs all of this on your machine.

And why have at least two pods? That's in the [Pod vs load balancer](/artigos/pod-x-load-balancer/) article, with a simulation.

---

**References:** [Dockerfile reference](https://docs.docker.com/reference/dockerfile/); [Multi-stage builds](https://docs.docker.com/build/building/multi-stage/); [Pods, Kubernetes documentation](https://kubernetes.io/docs/concepts/workloads/pods/); [Dockershim removal FAQ](https://kubernetes.io/blog/2022/02/17/dockershim-faq/).

# Chapter 3: Services and Actions

## Introduction to Services and Actions

In ROS2, besides topics, there are two other primary communication patterns: services and actions. While topics provide asynchronous, many-to-many communication, services and actions provide synchronous and asynchronous request-response patterns respectively.

## Services

Services provide a request-response communication pattern between nodes. A service has a client that sends a request and a server that processes the request and sends back a response.

### Service Architecture

- **Service Server**: Implements the service functionality
- **Service Client**: Calls the service and waits for a response

### Service Definition

Services are defined using `.srv` files that specify the request and response message types:

```
# Request message
string request_field
---
# Response message
bool success
string message
```

### Creating a Service Server

```python
service = self.create_service(
    ServiceType,
    'service_name',
    self.service_callback
)
```

### Creating a Service Client

```python
client = self.create_client(ServiceType, 'service_name')
```

## Actions

Actions are designed for long-running tasks that may take a significant amount of time to complete. They provide feedback during execution and can be canceled.

### Action Architecture

- **Action Server**: Implements the action functionality
- **Action Client**: Sends goals to the action server

### Action Definition

Actions are defined using `.action` files that specify the goal, result, and feedback message types:

```
# Goal definition
int32 goal_field
---
# Result definition
bool success
string message
---
# Feedback definition
float32 progress
string status
```

### Creating an Action Server

```python
self._action_server = ActionServer(
    self,
    ActionType,
    'action_name',
    execute_callback=self.execute_callback
)
```

### Creating an Action Client

```python
self._action_client = ActionClient(
    self,
    ActionType,
    'action_name'
)
```

## Comparison of Communication Patterns

| Pattern | Type | Use Case |
|---------|------|----------|
| Topics | Publish/Subscribe | Continuous data streaming |
| Services | Request/Response | Simple synchronous tasks |
| Actions | Goal/Result/Feedback | Long-running tasks with status |

## Best Practices

1. Use services for simple, synchronous operations
2. Use actions for complex, long-running operations
3. Use topics for continuous data streams
4. Always handle timeouts and errors appropriately
5. Design service and action interfaces carefully for future compatibility

This chapter covers the essential concepts of services and actions in ROS2, which complement the topic-based communication for more complex interaction patterns.
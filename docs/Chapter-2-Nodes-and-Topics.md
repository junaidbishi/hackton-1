# Chapter 2: Nodes and Topics

## Introduction to Nodes and Topics

In ROS2, nodes are the fundamental building blocks of a distributed system. Each node is a process that performs computation, and nodes communicate with each other through topics, services, and actions.

## Nodes

A node is a single executable that uses ROS 2 client library to communicate with other nodes. Nodes can publish or subscribe to topics, provide or use services, and send or receive actions.

### Creating a Node

To create a node in ROS2, you typically follow these steps:

1. Import the necessary libraries
2. Create a class that inherits from `rclpy.Node`
3. Initialize the node in the constructor
4. Create publishers, subscribers, services, etc.
5. Implement the main functionality

### Example Node Structure

```python
import rclpy
from rclpy.node import Node

class MyNode(Node):
    def __init__(self):
        super().__init__('my_node')
        # Node initialization code here
```

## Topics

Topics are named buses over which nodes exchange messages. Topics are an asynchronous, many-to-many communication mechanism.

### Publishers and Subscribers

- **Publisher**: A node that sends messages to a topic
- **Subscriber**: A node that receives messages from a topic

### Quality of Service (QoS)

ROS2 introduces Quality of Service profiles that allow you to specify how messages are delivered, including reliability, durability, and history policies.

## Working with Topics

### Creating a Publisher

```python
publisher = self.create_publisher(MessageType, 'topic_name', qos_profile)
```

### Creating a Subscriber

```python
subscriber = self.create_subscription(
    MessageType,
    'topic_name',
    self.callback_function,
    qos_profile
)
```

## Practical Example

Let's create a simple publisher and subscriber example to demonstrate how nodes and topics work together in ROS2.

This chapter covers the fundamental concepts of nodes and topics in ROS2, which form the backbone of ROS2 communication.
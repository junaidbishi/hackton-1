# Chapter 4: Parameters and Launch Files

## Introduction to Parameters and Launch Files

In ROS2, parameters and launch files are essential tools for configuring and launching complex systems. Parameters allow you to configure node behavior at runtime, while launch files provide a way to start multiple nodes with specific configurations simultaneously.

## Parameters

Parameters in ROS2 allow you to configure node behavior without recompiling code. They can be set at runtime and provide flexibility for different deployment scenarios.

### Parameter Types

ROS2 supports several parameter types:
- Integer
- Double
- String
- Boolean
- Lists (integer, double, string, boolean)

### Declaring Parameters

Parameters must be declared before they can be used:

```python
self.declare_parameter('param_name', default_value)
```

### Getting Parameter Values

```python
param_value = self.get_parameter('param_name').value
```

### Setting Parameters

Parameters can be set programmatically, via command line, or from parameter files.

## Launch Files

Launch files allow you to start multiple nodes with specific configurations in a single command. They are written in Python and provide powerful control over the launch process.

### Launch File Structure

A basic launch file includes:

```python
from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
    return LaunchDescription([
        Node(
            package='package_name',
            executable='executable_name',
            name='node_name',
            parameters=[
                {'param1': 'value1'},
                {'param2': 123}
            ]
        )
    ])
```

### Advanced Launch Features

Launch files support:
- Conditional launching
- Substitutions
- Event handlers
- Composable nodes
- Remapping

## Parameter Files

Parameter files in YAML format allow you to store configurations:

```yaml
node_name:
  ros__parameters:
    param1: value1
    param2: 123
```

## Best Practices

1. Use parameters for configuration values that may change between deployments
2. Provide sensible defaults for all parameters
3. Use launch files to manage complex multi-node systems
4. Organize parameters in hierarchical namespaces
5. Validate parameter values during node initialization
6. Document parameter meanings and valid ranges

## Practical Examples

### Example: Parameter Declaration and Usage

```python
class MyNode(Node):
    def __init__(self):
        super().__init__('my_node')

        # Declare parameters
        self.declare_parameter('frequency', 10.0)
        self.declare_parameter('topic_name', '/default_topic')

        # Use parameters
        self.frequency = self.get_parameter('frequency').value
        self.topic_name = self.get_parameter('topic_name').value
```

### Example: Launch File with Multiple Nodes

```python
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument
from launch.substitutions import LaunchConfiguration
from launch_ros.actions import Node

def generate_launch_description():
    # Declare launch arguments
    frequency_arg = DeclareLaunchArgument(
        'frequency',
        default_value='10.0',
        description='Frequency for processing'
    )

    return LaunchDescription([
        frequency_arg,
        Node(
            package='my_package',
            executable='publisher_node',
            name='publisher',
            parameters=[{
                'frequency': LaunchConfiguration('frequency')
            }]
        ),
        Node(
            package='my_package',
            executable='subscriber_node',
            name='subscriber',
            parameters=[{
                'queue_size': 10
            }]
        )
    ])
```

This chapter covers the essential concepts of parameters and launch files in ROS2, which are crucial for configuring and deploying complex robotic systems.
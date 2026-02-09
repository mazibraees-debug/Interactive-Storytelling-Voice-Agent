import json

with open("story_branches.json", "r") as f:
    STORY = json.load(f)

def get_text(node_name):
    return STORY.get(node_name, {}).get("text", "")

def get_next_node(current_node, user_choice):
    node = STORY.get(current_node)
    if not node:
        return None
    choices = node.get("choices", {})
    for key in choices.keys():
        if key in user_choice:  # basic keyword matching
            return choices[key]
    return None
